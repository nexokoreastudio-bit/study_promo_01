export type LeadFormData = {
  name: string
  phone: string
  academyName: string
  region: string
  interestInch: string
  installType: string
  message: string
  agree: boolean
  entry_url: string
  referrer: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_content?: string
}

export type LeadRecord = {
  created_at: string
  inquiry_type: 'study_promo_consult'
  formData: LeadFormData
}
