import { useEffect, useRef, useState } from 'react'
import { submitEnquiry, validate, type EnquiryErrors, type EnquiryInput } from './enquiry'

export interface UseEnquiryFormReturn {
  data: EnquiryInput
  errors: EnquiryErrors
  status: 'idle' | 'sending' | 'sent' | 'failed'
  reference: string
  serverMessage: string
  token: string
  setToken: (token: string) => void
  set: (k: keyof EnquiryInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void
  setValue: (k: keyof EnquiryInput, value: string) => void
  err: (k: keyof EnquiryErrors) => Record<string, unknown>
  /** Submit the form with the given payload. The hook fills in startedAt automatically.
   *  Returns true on successful submission, false when validation fails or the API errors. */
  submit: (payload: EnquiryInput) => Promise<boolean>
}

const FIELD_ORDER: (keyof EnquiryErrors)[] = ['name', 'email', 'phone', 'service', 'message']

export function useEnquiryForm(
  initialData: EnquiryInput,
  onTracked?: (payload: EnquiryInput, reference: string) => void,
): UseEnquiryFormReturn {
  const [data, setData] = useState<EnquiryInput>(initialData)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [reference, setReference] = useState('')
  const [serverMessage, setServerMessage] = useState('')
  const [token, setToken] = useState('')

  // Form-open timestamp for server-side bot timing detection.
  const startedAt = useRef(0)
  useEffect(() => { startedAt.current = Date.now() }, [])

  // Guards against duplicate analytics events (rapid double-submit or stale closures).
  const tracked = useRef(false)

  // Keep the callback ref up-to-date so stale closures never fire the wrong event.
  const onTrackedRef = useRef(onTracked)
  onTrackedRef.current = onTracked

  // Clear a field's error once its new value passes validation. Other fields keep their errors.
  const clearIfValid = (k: keyof EnquiryInput, value: string) =>
    setErrors((prev) => {
      if (!(k in prev)) return prev
      if (validate({ ...data, [k]: value })[k as keyof EnquiryErrors]) return prev
      const next = { ...prev }
      delete next[k as keyof EnquiryErrors]
      return next
    })

  const set = (k: keyof EnquiryInput) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = e.target.value
      setData((d) => ({ ...d, [k]: value }))
      clearIfValid(k, value)
    }

  const setValue = (k: keyof EnquiryInput, value: string) => {
    setData((d) => ({ ...d, [k]: value }))
    clearIfValid(k, value)
  }

  // Move keyboard focus to the first invalid control, in on-screen order, once the errors have rendered.
  const focusFirstInvalid = (errs: EnquiryErrors) => {
    const first = FIELD_ORDER.find((k) => errs[k])
    if (first) setTimeout(() => document.getElementById(first)?.focus(), 0)
  }

  const err = (k: keyof EnquiryErrors): Record<string, unknown> =>
    errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${k}-error` } : {}

  const submit = async (payload: EnquiryInput): Promise<boolean> => {
    // Always stamp the real start time regardless of what the caller passed.
    const finalPayload: EnquiryInput = { ...payload, startedAt: startedAt.current }

    const errs = validate(finalPayload)
    setErrors(errs)
    if (Object.keys(errs).length) {
      focusFirstInvalid(errs)
      return false
    }

    setStatus('sending')
    setServerMessage('')

    const r = await submitEnquiry(finalPayload, token)

    if (r.status === 'ok') {
      const ref = r.reference ?? ''
      setReference(ref)
      setStatus('sent')
      if (!tracked.current) {
        tracked.current = true
        onTrackedRef.current?.(finalPayload, ref)
      }
      return true
    }

    if (r.status === 'invalid') {
      if (r.fields) {
        setErrors(r.fields)
        focusFirstInvalid(r.fields)
      }
      setServerMessage(r.message)
      setStatus('idle')
    } else {
      setStatus('failed')
    }
    return false
  }

  return { data, errors, status, reference, serverMessage, token, setToken, set, setValue, err, submit }
}
