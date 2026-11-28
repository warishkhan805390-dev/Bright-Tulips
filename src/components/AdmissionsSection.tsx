import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { SCHOOL_CONTACT } from '../data/schoolData';

interface AdmissionsSectionProps {
  preselectedGrade: string;
}

interface FormState {
  parentName: string;
  email: string;
  phone: string;
  grade: string;
  visitType: string;
  notes: string;
}

const GRADE_OPTIONS = [
  'Kindergarten (Ages 4–5)',
  'The Primary School (Grades 1–5)',
  'The Middle School (Grades 6–8)',
  'Secondary School (Grades 9–12)',
];

export function AdmissionsSection({ preselectedGrade }: AdmissionsSectionProps) {
  const [form, setForm] = useState<FormState>({
    parentName: '',
    email: '',
    phone: '',
    grade: GRADE_OPTIONS[1],
    visitType: 'In-Person Campus Tour',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);

  useEffect(() => {
    if (preselectedGrade) {
      setForm((prev) => ({ ...prev, grade: preselectedGrade }));
      setSubmittedRecord(null);
    }
  }, [preselectedGrade]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.parentName.trim()) {
      nextErrors.parentName = 'Please enter a parent or guardian name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmittedRecord(form);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setForm({
      parentName: '',
      email: '',
      phone: '',
      grade: GRADE_OPTIONS[1],
      visitType: 'In-Person Campus Tour',
      notes: '',
    });
    setErrors({});
  };

  return (
    <section id="admissions" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Admissions Overview */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E2A47] [text-wrap:balance]">
              Admissions &amp; Campus Visits
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
              Applications for the upcoming academic year are open across Kindergarten through Grade 12.
              Schedule a guided campus walkthrough or request our curriculum prospectus.
            </p>

            <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0E2A47]" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-[#0E2A47]">Campus Address</div>
                  <div>{SCHOOL_CONTACT.addressLine1}</div>
                  <div>{SCHOOL_CONTACT.addressLine2}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0E2A47]" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-[#0E2A47]">Admissions Desk</div>
                  <div className="tabular-nums">{SCHOOL_CONTACT.phone}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0E2A47]" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-[#0E2A47]">Email</div>
                  <div>{SCHOOL_CONTACT.email}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#0E2A47]" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-[#0E2A47]">Visiting Hours</div>
                  <div className="tabular-nums">{SCHOOL_CONTACT.hours}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Client-Side Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#F7F9FB] p-5 sm:p-8">
              {submittedRecord ? (
                <div className="py-6 text-center sm:text-left">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#0E2A47]">
                    Inquiry Received for {submittedRecord.grade}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Thank you, <span className="font-semibold text-slate-800">{submittedRecord.parentName}</span>.
                    Our admissions coordinator will reach out to{' '}
                    <span className="font-semibold text-slate-800">{submittedRecord.email}</span>{' '}
                    within one school day to confirm your{' '}
                    <span className="font-semibold text-slate-800">{submittedRecord.visitType}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0E2A47] hover:bg-slate-50 transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="parent-name"
                        className="block text-sm font-medium text-[#0E2A47]"
                      >
                        Parent / Guardian Name
                      </label>
                      <input
                        id="parent-name"
                        type="text"
                        required
                        value={form.parentName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, parentName: e.target.value }))
                        }
                        placeholder="e.g. Priya Sharma"
                        className="mt-1.5 w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0E2A47] focus:outline-none focus:ring-2 focus:ring-[#0E2A47]/20"
                      />
                      {errors.parentName && (
                        <p className="mt-1 text-xs text-rose-600">{errors.parentName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="parent-email"
                        className="block text-sm font-medium text-[#0E2A47]"
                      >
                        Email Address
                      </label>
                      <input
                        id="parent-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="parent@example.com"
                        className="mt-1.5 w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0E2A47] focus:outline-none focus:ring-2 focus:ring-[#0E2A47]/20"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="parent-phone"
                        className="block text-sm font-medium text-[#0E2A47]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="parent-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 tabular-nums focus:border-[#0E2A47] focus:outline-none focus:ring-2 focus:ring-[#0E2A47]/20"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="grade-select"
                        className="block text-sm font-medium text-[#0E2A47]"
                      >
                        Academic Division
                      </label>
                      <select
                        id="grade-select"
                        value={form.grade}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, grade: e.target.value }))
                        }
                        className="mt-1.5 w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#0E2A47] focus:outline-none focus:ring-2 focus:ring-[#0E2A47]/20"
                      >
                        {GRADE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="visit-type"
                      className="block text-sm font-medium text-[#0E2A47]"
                    >
                      Preferred Interaction
                    </label>
                    <select
                      id="visit-type"
                      value={form.visitType}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, visitType: e.target.value }))
                      }
                      className="mt-1.5 w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#0E2A47] focus:outline-none focus:ring-2 focus:ring-[#0E2A47]/20"
                    >
                      <option value="In-Person Campus Tour">In-Person Campus Tour</option>
                      <option value="Virtual Admissions Counseling">Virtual Admissions Counseling</option>
                      <option value="Prospectus & Fee Structure Request">Prospectus &amp; Fee Structure Request</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-notes"
                      className="block text-sm font-medium text-[#0E2A47]"
                    >
                      Questions or Student Interests (Optional)
                    </label>
                    <textarea
                      id="inquiry-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      placeholder="Share your child's current grade, sports or arts interests, or preferred visit dates."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0E2A47] focus:outline-none focus:ring-2 focus:ring-[#0E2A47]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[46px] rounded-lg bg-[#0E2A47] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163B63] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    Request Admissions Call &amp; Campus Tour
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
