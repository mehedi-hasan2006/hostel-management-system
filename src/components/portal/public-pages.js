 "use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AppLink, Logo, Notice } from "@/components/portal/shared";
import { Button, Field, Icon, SelectField } from "@/components/ui";
import { api, setApiAccessToken } from "@/lib/api";
import { apiPaths } from "@/lib/api-contract";

export function PublicLanding() {
  return (
    <main className="landing">
      <header className="landing-nav">
        <Logo />
        <nav aria-label="প্রধান নেভিগেশন">
          <a href="#why-haven">নিবাস সম্পর্কে</a>
          <a href="#for-everyone">কারা ব্যবহার করবেন</a>
        </nav>
        <div className="landing-actions">
          <AppLink href="/login" className="nav-login">লগইন</AppLink>
          <Button href="/auth/register" className="nav-cta">নিবন্ধন করুন <Icon name="chevron" size={15} /></Button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="hero-tag"><span className="tag-dot" /> বাংলাদেশের শিক্ষার্থীদের জন্য ডিজিটাল আবাসন</div>
          <h1>হলজীবন হোক<br /><span>আরও সহজ,</span><br />আরও আপন।</h1>
          <p>আসন আবেদন থেকে দৈনন্দিন সেবা—শিক্ষার্থী ও হল প্রশাসনের সব প্রয়োজন এক নির্ভরযোগ্য ঠিকানায়।</p>
          <div className="hero-actions">
            <Button href="/auth/register" className="button-large">শিক্ষার্থী হিসেবে শুরু করুন <Icon name="chevron" size={17} /></Button>
            <Button href="/login" variant="text">প্রশাসনিক লগইন <Icon name="arrow" size={15} /></Button>
          </div>
          <div className="hero-social">
            <div className="avatar-stack"><span>আ</span><span>বা</span><span>হো</span><span>নিব</span></div>
            <div><strong>শিক্ষার্থী ও প্রশাসনের জন্য</strong><small>ক্যাম্পাস জীবনে সহজ সেবা, নিশ্চিন্তে।</small></div>
          </div>
        </div>
        <div className="hero-art" aria-label="বাংলাদেশি আবাসিক হলের চিত্র">
          <div className="art-sun" />
          <div className="art-building">
            <div className="building-roof" />
            <div className="building-face">
              <span className="window window-one" /><span className="window window-two" />
              <span className="window window-three" /><span className="window window-four" />
              <span className="building-door" />
            </div>
          </div>
          <div className="art-tree tree-left"><i /><b /></div>
          <div className="art-tree tree-right"><i /><b /></div>
          <div className="art-path" />
          <div className="floating-note note-top"><span className="note-icon"><Icon name="check" size={16} /></span><span><strong>আবাসনের তথ্য</strong><small>নিজের কক্ষ ও সেবা এক জায়গায়</small></span></div>
          <div className="floating-note note-bottom"><span className="weather-sun">☀</span><span><strong>আপনার আপন ঠিকানা</strong><small>হলসেবা, সহজ ব্যবস্থাপনা</small></span></div>
          <div className="art-caption">নতুন স্বপ্নের ঠিকানা <span>✳</span></div>
        </div>
      </section>

      <section className="landing-strip" id="why-haven">
        <p>শুধু চার দেয়াল নয়</p>
        <div className="strip-line" />
        <span>ভালো আবাসন বদলে দেয় প্রতিদিন।</span>
      </section>

      <section className="features" id="for-everyone">
        <div className="feature-intro">
          <p className="eyebrow">প্রয়োজনীয় সবকিছু, এক জায়গায়</p>
          <h2>কাগজপত্র কম।<br /><span>সেবার গতি বেশি।</span></h2>
        </div>
        <div className="feature-card"><span className="feature-icon feature-peach"><Icon name="people" /></span><h3>আবাসিক শিক্ষার্থীদের জন্য</h3><p>নিজের কক্ষ, আবেদন, অভিযোগ ও জরুরি আপডেট—সবসময় হাতের কাছে।</p><AppLink href="/login">শিক্ষার্থী পোর্টাল <Icon name="arrow" size={14} /></AppLink></div>
        <div className="feature-card"><span className="feature-icon feature-sage"><Icon name="grid" /></span><h3>হল প্রশাসনের জন্য</h3><p>শিক্ষার্থী, কক্ষ, নিবন্ধন ও সেবার অনুরোধ সহজে পরিচালনা করুন।</p><AppLink href="/login">প্রশাসনিক পোর্টাল <Icon name="arrow" size={14} /></AppLink></div>
      </section>
      <footer className="landing-footer"><Logo /><span>আধুনিক আবাসন, আপন ব্যবস্থাপনা।</span><span>© ২০২৬ নিবাস · বাংলাদেশ</span></footer>
    </main>
  );
}

export function AuthPage({ type, role, notice, noticeTone, setNotice }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [selectedRole, setSelectedRole] = useState(role || "student");
  const isRegister = type === "register";
  const isForgot = type === "forgot-password";
  const isChange = type === "change-password";
  const heading = isRegister ? "নতুন অ্যাকাউন্ট খুলুন" : isForgot ? "পাসওয়ার্ড ভুলে গেছেন?" : isChange ? "নতুন পাসওয়ার্ড দিন" : "আবার স্বাগতম";
  const subheading = isRegister
    ? "শিক্ষার্থী পোর্টালে প্রবেশ করতে নিবন্ধন সম্পন্ন করুন।"
    : isForgot
      ? "আপনার নিবন্ধিত ইমেইল দিন—পুনরুদ্ধারের নির্দেশনা পাঠানো হবে।"
      : isChange
        ? "আপনার অ্যাকাউন্টের জন্য একটি নতুন পাসওয়ার্ড নির্ধারণ করুন।"
        : `${selectedRole === "admin" ? "হল প্রশাসন" : "শিক্ষার্থী পোর্টালে"} প্রবেশ করুন।`;

  async function submit(event) {
    event.preventDefault();
    const password = event.currentTarget.elements.namedItem("password");
    const confirmPassword = event.currentTarget.elements.namedItem("confirmPassword");
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setCustomValidity("পাসওয়ার্ড দুটি মিলছে না।");
      confirmPassword.reportValidity();
      confirmPassword.addEventListener("input", () => confirmPassword.setCustomValidity(""), { once: true });
      return;
    }
    if (isForgot) {
      setNotice("পাসওয়ার্ড পুনরুদ্ধার endpoint backend OpenAPI-তে নেই।", "info");
      return;
    }
    if (isChange) {
      setNotice("পাসওয়ার্ড পরিবর্তন endpoint backend OpenAPI-তে নেই।", "info");
      return;
    }

    setSubmitting(true);
    const form = new FormData(event.currentTarget);
    try {
      if (isRegister) {
        await api.request(apiPaths.registerStudent, {
          method: "POST",
          body: {
            name: form.get("name"),
            roll: Number(form.get("roll")),
            department: form.get("department"),
            email: form.get("email"),
            password: form.get("password"),
          },
        });
        setNotice("নিবন্ধন সফল হয়েছে। এখন লগইন করুন।");
        event.currentTarget.reset();
      } else {
        const loginResult = await api.request(apiPaths.login, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            username: form.get("username"),
            password: form.get("password"),
            grant_type: "password",
          }),
        });
        if (!loginResult?.access_token) {
          throw new Error(
            "লগইন response-এ access_token পাওয়া যায়নি। Backend OAuth2 token response যাচাই করুন।",
          );
        }
        setApiAccessToken(loginResult.access_token);
        setNotice("লগইন সফল হয়েছে।");
        router.push(selectedRole === "admin" ? "/admin" : "/student");
      }
    } catch (error) {
      const message =
        error instanceof TypeError
          ? "Backend-এ সংযোগ করা যাচ্ছে না। ইন্টারনেট সংযোগ এবং backend-এর অবস্থা যাচাই করুন।"
          : error instanceof Error
            ? error.message
            : "অনুরোধটি সম্পন্ন করা যায়নি।";
      setNotice(message, "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-visual">
        <Logo light />
        <div className="auth-visual-copy">
          <span className="auth-kicker"><span className="tag-dot" /> আপনার ক্যাম্পাস, আপনার নিবাস</span>
          <h2>হলজীবন হোক<br />আরও সহজ,<br /><span>আরও আপন।</span></h2>
          <p>বাংলাদেশের শিক্ষার্থীদের জন্য আবাসন ও হলসেবার সহজ ডিজিটাল অভিজ্ঞতা।</p>
        </div>
        <div className="auth-art-shape"><div className="shape-building"><span /><span /><span /><span /></div><div className="shape-plant">✳</div></div>
        <span className="auth-footnote">HAVEN · A CAMPUS HOME</span>
      </div>
      <div className="auth-panel">
        {!isForgot && !isChange && (isRegister || selectedRole === "student") && <div className="auth-panel-top"><span>{isRegister ? "আগে থেকেই অ্যাকাউন্ট আছে?" : "নিবাসে নতুন?"}</span><AppLink href={isRegister ? "/login" : "/auth/register"}>{isRegister ? "লগইন" : "নিবন্ধন করুন"}</AppLink></div>}
        <div className="auth-form-wrap">
          <AppLink href="/" className="back-home"><span>←</span> হোমে ফিরে যান</AppLink>
          <p className="eyebrow">{selectedRole === "admin" ? "হল প্রশাসন" : "আপনার ক্যাম্পাস নিবাস"}</p>
          <h1>{heading}</h1>
          <p className="auth-subheading">{subheading}</p>
          {notice && <Notice tone={noticeTone || "info"}>{notice}</Notice>}
          <form className="form-stack" onSubmit={submit}>
            {isRegister && <Field label="পূর্ণ নাম" name="name" autoComplete="name" placeholder="আপনার নাম" required />}
            {isRegister && <Field label="রোল" name="roll" type="number" min="1" placeholder="শিক্ষার্থী রোল" required />}
            {isRegister && <Field label="বিভাগ" name="department" placeholder="যেমন: CST" required />}
            {isRegister && <Field label="ইমেইল ঠিকানা" name="email" type="email" autoComplete="email" placeholder="name@university.edu.bd" required />}
            {isForgot && <Field label="ইমেইল ঠিকানা" name="email" type="email" autoComplete="email" placeholder="name@university.edu.bd" required />}
            {!isRegister && !isForgot && !isChange && (
              <SelectField
                label="অ্যাকাউন্টের ধরন"
                name="role"
                value={selectedRole}
                onChange={(event) => setSelectedRole(event.target.value)}
              >
                <option value="student">শিক্ষার্থী</option>
                <option value="admin">হল প্রশাসক</option>
              </SelectField>
            )}
            {!isRegister && !isForgot && !isChange && <Field label="ইউজারনেম বা ইমেইল" name="username" type="text" autoComplete="username" placeholder="আপনার ইউজারনেম বা ইমেইল" required />}
            {!isForgot && <Field label={isChange ? "বর্তমান পাসওয়ার্ড" : "পাসওয়ার্ড"} name="password" type="password" autoComplete={isChange ? "current-password" : isRegister ? "new-password" : "current-password"} placeholder={isRegister || isChange ? "কমপক্ষে ৮ অক্ষর" : "আপনার পাসওয়ার্ড"} minLength={isRegister || isChange ? 8 : undefined} required />}
            {(isRegister || isChange) && <Field label="পাসওয়ার্ড নিশ্চিত করুন" name="confirmPassword" type="password" autoComplete="new-password" placeholder="আবার পাসওয়ার্ড লিখুন" minLength={8} required />}
            {!isRegister && !isForgot && !isChange && <div className="auth-inline"><AppLink href="/auth/forgot-password">পাসওয়ার্ড ভুলে গেছেন?</AppLink></div>}
            <Button type="submit" className="button-full" disabled={submitting}>{submitting ? "প্রক্রিয়াধীন..." : isRegister ? "শিক্ষার্থী নিবন্ধন" : isForgot ? "পুনরুদ্ধার নির্দেশনা পাঠান" : isChange ? "পাসওয়ার্ড পরিবর্তন" : "লগইন"} <Icon name="chevron" size={16} /></Button>
          </form>
          {isForgot && <div className="role-switch">মনে পড়েছে? <AppLink href="/login">লগইনে ফিরে যান</AppLink></div>}
          {isRegister && <p className="terms-note">চালিয়ে গেলে আপনি হলের নিয়মাবলি মেনে চলতে সম্মত হচ্ছেন।</p>}
        </div>
      </div>
    </main>
  );
}
