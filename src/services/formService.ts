
/**
 * Service to handle form submissions to Formspree, webhooks and fallback handling
 * All messages, diagnosis and CV submissions are directed to info@skirionmedia.com
 */

export interface FormSubmissionPayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
  _subject?: string;
  _replyto?: string;
  _to?: string;
  score?: any;
  answers?: any;
  file?: File | null;
  attachment?: File | Blob | null;
  fileName?: string;
  fileSize?: string;
  fileType?: string;
  fileBase64?: string;
  source?: string;
  [key: string]: any;
}

/**
 * Utility to convert a File object into a base64 Data URL
 */
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};

export const submitToFormspree = async (data: FormSubmissionPayload | FormData): Promise<{ success: boolean; data?: any }> => {
  let formspreeId = import.meta.env.VITE_FORMSPREE_ID;
  const webhookUrl = import.meta.env.VITE_WEBHOOK_URL;
  
  // Use official Formspree endpoint or default ID
  if (!formspreeId || formspreeId === 'your_formspree_id_here' || formspreeId.trim() === '') {
    formspreeId = 'mvzdlook';
  }

  // Extract ID if full URL was provided
  if (formspreeId.includes('formspree.io/f/')) {
    formspreeId = formspreeId.split('/').pop() || 'mvzdlook';
  }

  const recipientEmail = 'info@skirionmedia.com';
  const timestamp = new Date().toISOString();
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://skirionmedia.com';

  // Build FormData for multipart upload (ensures native attachment support on Formspree)
  const formData = new FormData();
  let userFile: File | Blob | null = null;
  let userFileName = '';
  let applicantEmail = '';
  let subject = '[SKIRION MEDIA] Nuevo Envío de Formulario';

  // Storage log record
  const logData: Record<string, any> = {
    _timestamp: timestamp,
    _source_url: currentUrl,
    _to: recipientEmail,
    recipient: recipientEmail
  };

  if (data instanceof FormData) {
    for (const [key, value] of data.entries()) {
      if (typeof value !== 'string') {
        userFile = value;
        userFileName = (value as File).name || 'adjunto';
        formData.append(key, value);
        logData[key] = userFileName;
      } else {
        formData.append(key, value);
        logData[key] = value;
        if (key === 'email') applicantEmail = String(value);
        if (key === '_subject') subject = String(value);
      }
    }
  } else {
    // Extract file
    if (data.file instanceof File) {
      userFile = data.file;
      userFileName = data.file.name;
    } else if (data.attachment instanceof File || data.attachment instanceof Blob) {
      userFile = data.attachment;
      userFileName = (data.attachment as File).name || 'adjunto';
    }

    applicantEmail = data.email || data._replyto || recipientEmail;
    if (data._subject) subject = data._subject;

    // Append core fields
    if (data.name) formData.append('name', data.name);
    if (data.email) formData.append('email', data.email);
    if (data.phone) formData.append('phone', data.phone);
    if (data.company) formData.append('company', data.company);
    if (data.message) formData.append('message', data.message);
    if (data.source) formData.append('source', data.source);

    // Format score or answers if passed from diagnostic/checklist
    if (data.score) {
      const scoreStr = typeof data.score === 'object' ? JSON.stringify(data.score, null, 2) : String(data.score);
      formData.append('score', scoreStr);
      logData.score = data.score;
    }
    if (data.answers) {
      const answersStr = typeof data.answers === 'object' ? JSON.stringify(data.answers, null, 2) : String(data.answers);
      formData.append('answers', answersStr);
      logData.answers = data.answers;
    }

    // Append remaining custom fields
    Object.keys(data).forEach(key => {
      if (!['name', 'email', 'phone', 'company', 'message', 'file', 'attachment', 'score', 'answers', 'source', '_subject', '_replyto', '_to', 'recipient'].includes(key)) {
        const val = data[key];
        if (val !== undefined && val !== null) {
          const strVal = typeof val === 'object' ? JSON.stringify(val) : String(val);
          formData.append(key, strVal);
          logData[key] = val;
        }
      }
    });

    logData.name = data.name;
    logData.email = data.email;
    logData.phone = data.phone;
    logData.company = data.company;
    logData.message = data.message;
  }

  // Set system headers
  formData.set('_subject', subject);
  formData.set('_replyto', applicantEmail || recipientEmail);
  formData.set('_to', recipientEmail);
  formData.set('recipient', recipientEmail);
  formData.set('_timestamp', timestamp);
  formData.set('_source_url', currentUrl);

  logData._subject = subject;
  logData._replyto = applicantEmail;

  // Handle attachment for Formspree validation compatibility
  if (userFile) {
    formData.set('attachment', userFile, userFileName);
    formData.set('file', userFile, userFileName);
    logData.attachment_name = userFileName;
  } else {
    // If no user file provided, attach a clean summary text blob to satisfy Formspree schema validation
    const summaryText = `SKIRION MEDIA GROUP - Solicitud de Información\nFecha: ${new Date().toLocaleString()}\nOrigen: ${currentUrl}\nAsunto: ${subject}\nNombre: ${logData.name || 'N/A'}\nEmail: ${applicantEmail || 'N/A'}\nTeléfono: ${logData.phone || 'N/A'}\nEmpresa: ${logData.company || 'N/A'}\nMensaje: ${logData.message || 'N/A'}`;
    const summaryBlob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    formData.set('attachment', summaryBlob, 'resumen_solicitud.txt');
  }

  // Backup in client local storage
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const pendingKey = 'skirion_submissions_log';
      const existing = JSON.parse(localStorage.getItem(pendingKey) || '[]');
      existing.push({
        timestamp: timestamp,
        data: logData
      });
      localStorage.setItem(pendingKey, JSON.stringify(existing.slice(-25)));
    }
  } catch (e) {
    // Non-blocking localStorage catch
  }

  // Submit to Formspree endpoint using multipart FormData
  const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
    method: 'POST',
    headers: {
      'Accept': 'application/json'
    },
    body: formData
  });

  // Optional Webhook trigger (Zapier / Make / WhatsApp)
  if (webhookUrl && webhookUrl.trim() !== '') {
    try {
      fetch(webhookUrl.trim(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(logData)
      }).catch(err => console.warn('Webhook notification notice:', err));
    } catch (whErr) {
      console.warn('Webhook trigger notice:', whErr);
    }
  }

  if (response.ok || response.status === 200 || response.status === 201 || response.status === 202 || response.status === 204) {
    return { success: true };
  } else {
    let errorDetail = 'Error al enviar el formulario';
    try {
      const errJson = await response.json();
      if (errJson.error) errorDetail = errJson.error;
      if (errJson.errors && Array.isArray(errJson.errors)) {
        errorDetail = errJson.errors.map((e: any) => e.message || e.field).join(', ');
      }
    } catch (e) {
      // Fallback
    }
    throw new Error(errorDetail);
  }
};




