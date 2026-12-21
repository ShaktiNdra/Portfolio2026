'use client';
import Action from '../Action';
import { useActionState } from 'react';

import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';

const initialState = {
  success: false,
  message: '',
};

export default function Contact() {
  const [state, formAction, isPending] = useActionState(
    Action,
    initialState
  );

  const EMAIL = 'shaktindra1111@gmail.com';

  const socialLinks = [
    {
      name: 'GitHub',
      detail: 'Explore my code',
      href: 'https://github.com/ShaktiNdra',
      icon: 'github',
    },
    {
      name: 'LinkedIn',
      detail: 'Connect professionally',
      href: 'https://www.linkedin.com/in/shaktindra-sahoo-baba3b328',
      icon: 'linkedin',
    },

    {
      name: 'LeetCode',
      detail: 'My Leetcode journey',
      href: 'https://leetcode.com/u/Shaktindra1111/',
      icon: 'leetcode',
    },
    {
      name: 'WhatsApp',
      icon: 'whatsapp',
      href: 'https://wa.me/9437681739',
      detail: 'Chat with me',
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0D0F12] px-5 py-24 text-[#F5F5F5] sm:px-8 sm:py-28 lg:px-12"
    >
      {/* Background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#C91B68]/[0.07] blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-[#C91B68]/5 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C91B68]/25 bg-[#C91B68]/[0.07] px-4 py-2">
            <Sparkles size={14} className="text-[#C91B68]" />

            <span className="text-xs font-medium tracking-[0.2em] text-[#C91B68]">
              GET IN TOUCH
            </span>
          </div>

          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Let&apos;s make something
            <br />
            <span className="text-[#C91B68]">
              remarkable.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#C7CACC] sm:text-base">
            Have an idea, a project, or an opportunity to discuss?
            I&apos;d love to hear from you. Let&apos;s turn good ideas
            into meaningful digital experiences.
          </p>
        </div>

        {/* Main contact layout */}
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left column */}
          <div className="flex flex-col rounded-3xl border border-white/[0.07] bg-[#18131C] p-7 sm:p-9 lg:p-10">
            <span className="text-xs font-medium tracking-[0.2em] text-[#C91B68]">
              01 / CONTACT DETAILS
            </span>

            <h3 className="mt-5 text-2xl font-semibold sm:text-3xl">
              Let&apos;s start a conversation.
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#C7CACC]">
              Whether it&apos;s a full-stack application, a creative
              collaboration, or a technical discussion, feel free
              to reach out.
            </p>

            {/* Email card */}
            <a
              href={`mailto:${EMAIL}`}
              className="group mt-8 flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-[#211923] p-4 transition-colors hover:border-[#C91B68]/40"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C91B68]/10 text-[#C91B68]">
                <Mail size={21} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs text-[#C7CACC]">
                  Email me at
                </p>

                <p className="mt-1 break-all text-sm font-medium">
                  {EMAIL}
                </p>
              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-[#C7CACC] transition group-hover:text-[#C91B68]"
              />
            </a>

            {/* Location card */}
            <div className="mt-4 flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-[#211923] p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C91B68]/10 text-[#C91B68]">
                <MapPin size={21} />
              </div>

              <div>
                <p className="text-xs text-[#C7CACC]">
                  Location
                </p>

                <p className="mt-1 text-sm font-medium">
                  Berhampur, India ·  Open to remote collaboration
                </p>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-9">
              <p className="mb-4 text-xs tracking-[0.15em] text-[#C7CACC]">
                FIND ME ONLINE
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name}: ${social.detail}`}
                    className="group flex items-center gap-3 rounded-xl border border-white/[0.07] p-3 transition hover:border-[#C91B68]/40 hover:bg-[#C91B68]/4"
                  >
                    {/* Inline brand icons */}
                    <svg
                      role="img"
                      aria-label={social.name}
                      viewBox="0 0 24 24"
                      className="h-4.75 w-4.75 shrink-0 fill-[#C91B68] transition-transform group-hover:scale-110"
                    >

                      {social.icon === 'github' ? (
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.9-.015 3.3 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12Z" />
                      ) : social.icon === 'linkedin' ? (
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
                      )

                        : social.icon === 'leetcode' ? (
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="leetcode"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" fill="#C91B68"></path></svg>
                        )

                          : social.icon === 'whatsapp' ? (
                            <path d="M12 2a10 10 0 0 0-8.66 15l-1.3 4.75L6.9 20.5A10 10 0 1 0 12 2Zm0 2a8 8 0 0 1 0 16 7.9 7.9 0 0 1-4.1-1.14l-.3-.18-2.7.71.72-2.63-.2-.32A8 8 0 0 1 12 4Zm-3.1 3.5c-.2 0-.5.08-.76.37-.26.28-.99.97-.99 2.37s1.01 2.75 1.15 2.94c.14.19 1.95 3.12 4.82 4.25 2.38.94 2.87.75 3.39.7.52-.05 1.67-.68 1.9-1.34.23-.66.23-1.23.16-1.35-.06-.12-.25-.19-.52-.33-.27-.13-1.58-.78-1.82-.87-.25-.1-.43-.14-.61.14-.18.27-.7.87-.86 1.05-.16.18-.32.2-.59.07-.27-.14-1.13-.42-2.15-1.33-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.56.12-.12.27-.32.4-.48.13-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.13-.61-1.47-.84-2.01-.22-.52-.44-.45-.61-.46Z" />
                          ) : (
                            <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z" />
                          )}

                    </svg>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">
                        {social.name}
                      </p>

                      <p className="mt-1 text-xs text-[#C7CACC]">
                        {social.detail}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={15}
                      className="text-[#C7CACC] transition group-hover:text-[#C91B68]"
                    />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-10">
              <div className="flex items-center gap-2 text-xs text-[#C7CACC]">
                <span className="h-2 w-2 rounded-full bg-[#C91B68]" />
                Always curious. Always building.
              </div>
            </div>
          </div>

          {/* Right column: contact form */}
          <div className="rounded-3xl border border-white/[0.07] bg-[#18131C] p-7 sm:p-9 lg:p-10">
            <span className="text-xs font-medium tracking-[0.2em] text-[#C91B68]">
              02 / SEND A MESSAGE
            </span>

            <h3 className="mt-5 text-2xl font-semibold sm:text-3xl">
              Tell me about your idea.
            </h3>

            <p className="mt-3 text-sm leading-6 text-[#C7CACC]">
              Fill in the details below and let&apos;s get the
              conversation started.
            </p>

            <form
              action={formAction}
              className="mt-8 space-y-5"
            >
              {/* Name and email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm text-[#F5F5F5]"
                  >
                    Your name
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="John Doe"
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#211923] px-4 py-3.5 text-sm text-[#F5F5F5] outline-none transition placeholder:text-[#8B8993] focus:border-[#C91B68]/70 focus:ring-2 focus:ring-[#C91B68]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm text-[#F5F5F5]"
                  >
                    Email address
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="john@example.com"
                    required
                    className="w-full rounded-xl border border-white/9 bg-[#211923] px-4 py-3.5 text-sm text-[#F5F5F5] outline-none transition placeholder:text-[#8B8993] focus:border-[#C91B68]/70 focus:ring-2 focus:ring-[#C91B68]/10"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm text-[#F5F5F5]"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="What would you like to discuss?"
                  className="w-full rounded-xl border border-white/9 bg-[#211923] px-4 py-3.5 text-sm text-[#F5F5F5] outline-none transition placeholder:text-[#8B8993] focus:border-[#C91B68]/70 focus:ring-2 focus:ring-[#C91B68]/10"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm text-[#F5F5F5]"
                >
                  Your message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me a little about your project or idea..."
                  required
                  className="w-full resize-y rounded-xl border border-white/9 bg-[#211923] px-4 py-3.5 text-sm leading-6 text-[#F5F5F5] outline-none transition placeholder:text-[#8B8993] focus:border-[#C91B68]/70 focus:ring-2 focus:ring-[#C91B68]/10"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isPending}
                className="disabled:cursor-not-allowed disabled:opacity-50 group flex w-full items-center justify-center gap-3 rounded-xl bg-[#C91B68] px-6 py-4 text-sm font-semibold text-[#F5F5F5] transition hover:bg-[#809FFF] hover:text-[#0D0F12] focus:outline-none focus:ring-2 focus:ring-[#C91B68] focus:ring-offset-2 focus:ring-offset-[#18131C]"
              >
                {isPending ? 'Sending...' : 'Send Email'}
                <Send size={17} />
              </button>

              {/* Success or failure message */}
              {!isPending && state.message && (
                <p
                  role={state.success ? 'status' : 'alert'}
                  className={`rounded-xl border p-4 text-center text-sm font-medium ${
                    state.success
                      ? 'border-green-500/30 bg-green-500/10 text-green-400'
                      : 'border-red-500/30 bg-red-500/10 text-red-400'
                  }`}
                >
                  {state.message}
                </p>
              )}

              <p className="text-center text-xs leading-5 text-[#9A99A3]">
                Your message will be sent through this contact form.
              </p>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/8 pt-8 text-center sm:flex-row sm:text-left">
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-sm text-[#C7CACC] transition hover:text-[#C91B68]"
          >
            Back to top
            <ArrowDown size={15} className="rotate-180" />
          </a>

          <p className="text-xs text-[#9A99A3]">
            © 2026 · Built with curiosity and code.
          </p>

          <a
            href={`mailto:${EMAIL}`}
            className="text-sm text-[#C91B68] transition hover:text-[#809FFF]"
          >
            Let&apos;s connect ↗
          </a>
        </div>
      </div>
    </section>
  );
}
