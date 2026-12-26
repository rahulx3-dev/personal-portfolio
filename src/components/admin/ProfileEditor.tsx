"use client";

import { useState, type FormEvent } from "react";
import { FormField } from "@/components/ui/FormField";
import type { SocialLinkRecord } from "@/db/schema";
import { saveProfileAction } from "@/lib/admin-actions";
import { splitLineList } from "@/lib/cms-validation";

interface MediaOption {
  id: string;
  filename: string;
  kind: string;
  url: string;
}

interface ProfileEditorProps {
  initialProfile: {
    name: string;
    title: string;
    tagline: string;
    shortIntro: string;
    extendedBio: string;
    location: string;
    email: string;
    contactIntro: string;
    profileMediaId: string | null;
    resumeMediaId: string | null;
    professionalInterests: string[];
    websiteInfo: Record<string, string>;
    socialLinks: SocialLinkRecord[];
  } | null;
  mediaOptions: MediaOption[];
}

const INPUT_CLASS =
  "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

export function ProfileEditor({
  initialProfile,
  mediaOptions,
}: ProfileEditorProps) {
  const [name, setName] = useState(initialProfile?.name ?? "");
  const [title, setTitle] = useState(initialProfile?.title ?? "");
  const [tagline, setTagline] = useState(initialProfile?.tagline ?? "");
  const [shortIntro, setShortIntro] = useState(
    initialProfile?.shortIntro ?? ""
  );
  const [extendedBio, setExtendedBio] = useState(
    initialProfile?.extendedBio ?? ""
  );
  const [location, setLocation] = useState(initialProfile?.location ?? "");
  const [email, setEmail] = useState(initialProfile?.email ?? "");
  const [contactIntro, setContactIntro] = useState(
    initialProfile?.contactIntro ?? ""
  );
  const [profileMediaId, setProfileMediaId] = useState<string>(
    initialProfile?.profileMediaId ?? ""
  );
  const [resumeMediaId, setResumeMediaId] = useState<string>(
    initialProfile?.resumeMediaId ?? ""
  );
  const [interestsText, setInterestsText] = useState(
    (initialProfile?.professionalInterests ?? []).join("\n")
  );
  const [websiteTitle, setWebsiteTitle] = useState(
    initialProfile?.websiteInfo?.siteTitle ?? ""
  );
  const [websiteTagline, setWebsiteTagline] = useState(
    initialProfile?.websiteInfo?.siteDescription ?? ""
  );
  const [socialLinks, setSocialLinks] = useState<SocialLinkRecord[]>(
    initialProfile?.socialLinks ?? []
  );

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const imageOptions = mediaOptions.filter((m) => m.kind !== "resume");
  const resumeOptions = mediaOptions.filter((m) => m.kind === "resume");

  const addSocialLink = () => {
    setSocialLinks((prev) => [
      ...prev,
      { label: "", href: "", platform: "github" },
    ]);
  };

  const updateSocial = (
    index: number,
    patch: Partial<SocialLinkRecord>
  ) => {
    setSocialLinks((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item))
    );
  };

  const removeSocial = (index: number) => {
    setSocialLinks((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      await saveProfileAction({
        name,
        title,
        tagline,
        shortIntro,
        extendedBio,
        location,
        email,
        contactIntro,
        profileMediaId: profileMediaId || null,
        resumeMediaId: resumeMediaId || null,
        professionalInterests: splitLineList(interestsText),
        websiteInfo: {
          siteTitle: websiteTitle.trim(),
          siteDescription: websiteTagline.trim(),
        },
        socialLinks: socialLinks.filter(
          (s) => s.label.trim() && s.href.trim()
        ),
      });
      setFeedback({ type: "success", message: "Profile and contact saved." });
    } catch (err) {
      setFeedback({
        type: "error",
        message:
          err instanceof Error ? err.message : "Failed to save profile.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-5 rounded-md border border-border bg-surface p-5 sm:grid-cols-2">
        <FormField id="profile-name" label="Full Name">
          <input
            id="profile-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`${INPUT_CLASS} h-10`}
          />
        </FormField>

        <FormField id="profile-title" label="Professional Title">
          <input
            id="profile-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`${INPUT_CLASS} h-10`}
          />
        </FormField>

        <div className="sm:col-span-2">
          <FormField id="profile-tagline" label="Tagline">
            <input
              id="profile-tagline"
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className={`${INPUT_CLASS} h-10`}
            />
          </FormField>
        </div>

        <div className="sm:col-span-2">
          <FormField id="profile-short-intro" label="Short Introduction">
            <textarea
              id="profile-short-intro"
              rows={3}
              value={shortIntro}
              onChange={(e) => setShortIntro(e.target.value)}
              className={INPUT_CLASS}
            />
          </FormField>
        </div>

        <div className="sm:col-span-2">
          <FormField id="profile-extended-bio" label="Extended Biography">
            <textarea
              id="profile-extended-bio"
              rows={6}
              value={extendedBio}
              onChange={(e) => setExtendedBio(e.target.value)}
              className={INPUT_CLASS}
            />
          </FormField>
        </div>

        <FormField id="profile-location" label="Location (Optional)">
          <input
            id="profile-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={`${INPUT_CLASS} h-10`}
          />
        </FormField>

        <FormField id="profile-email" label="Public Contact Email">
          <input
            id="profile-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`${INPUT_CLASS} h-10`}
          />
        </FormField>

        <div className="sm:col-span-2">
          <FormField id="profile-contact-intro" label="Contact Page Intro">
            <textarea
              id="profile-contact-intro"
              rows={2}
              value={contactIntro}
              onChange={(e) => setContactIntro(e.target.value)}
              className={INPUT_CLASS}
            />
          </FormField>
        </div>

        <div className="sm:col-span-2">
          <FormField
            id="profile-interests"
            label="Professional Interests (one per line)"
          >
            <textarea
              id="profile-interests"
              rows={4}
              value={interestsText}
              onChange={(e) => setInterestsText(e.target.value)}
              className={INPUT_CLASS}
            />
          </FormField>
        </div>

        <FormField id="profile-photo" label="Profile Photograph">
          <select
            id="profile-photo"
            value={profileMediaId}
            onChange={(e) => setProfileMediaId(e.target.value)}
            className={`${INPUT_CLASS} h-10`}
          >
            <option value="">None selected</option>
            {imageOptions.map((m) => (
              <option key={m.id} value={m.id}>
                {m.filename} ({m.kind})
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="profile-resume" label="Active Resume PDF">
          <select
            id="profile-resume"
            value={resumeMediaId}
            onChange={(e) => setResumeMediaId(e.target.value)}
            className={`${INPUT_CLASS} h-10`}
          >
            <option value="">None selected</option>
            {resumeOptions.map((m) => (
              <option key={m.id} value={m.id}>
                {m.filename}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="website-title" label="Website Title Override">
          <input
            id="website-title"
            type="text"
            value={websiteTitle}
            onChange={(e) => setWebsiteTitle(e.target.value)}
            className={`${INPUT_CLASS} h-10`}
          />
        </FormField>

        <FormField id="website-desc" label="Website Meta Description">
          <input
            id="website-desc"
            type="text"
            value={websiteTagline}
            onChange={(e) => setWebsiteTagline(e.target.value)}
            className={`${INPUT_CLASS} h-10`}
          />
        </FormField>
      </div>

      <div className="space-y-4 rounded-md border border-border bg-surface p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            Social &amp; Professional Links
          </h2>
          <button
            type="button"
            onClick={addSocialLink}
            className="rounded border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted"
          >
            Add Link
          </button>
        </div>

        {socialLinks.length === 0 ? (
          <p className="text-xs text-muted-foreground">
            No social links added yet.
          </p>
        ) : (
          <div className="space-y-3">
            {socialLinks.map((link, index) => (
              <div
                key={index}
                className="grid grid-cols-1 gap-3 border border-border bg-background p-3 sm:grid-cols-4"
              >
                <select
                  aria-label="Platform"
                  value={link.platform}
                  onChange={(e) =>
                    updateSocial(index, {
                      platform: e.target.value as SocialLinkRecord["platform"],
                    })
                  }
                  className={`${INPUT_CLASS} h-9`}
                >
                  <option value="github">GitHub</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="x">X</option>
                  <option value="website">Website</option>
                  <option value="email">Email</option>
                  <option value="other">Other</option>
                </select>
                <input
                  type="text"
                  placeholder="Label (e.g. GitHub)"
                  value={link.label}
                  onChange={(e) =>
                    updateSocial(index, { label: e.target.value })
                  }
                  className={`${INPUT_CLASS} h-9`}
                />
                <input
                  type="text"
                  placeholder="https://..."
                  value={link.href}
                  onChange={(e) =>
                    updateSocial(index, { href: e.target.value })
                  }
                  className={`${INPUT_CLASS} h-9`}
                />
                <button
                  type="button"
                  onClick={() => removeSocial(index)}
                  className="rounded border border-border bg-surface px-3 py-1 text-xs font-medium text-red-600 hover:bg-muted dark:text-red-400"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {feedback && (
        <p
          role="status"
          className={`text-sm ${
            feedback.type === "error"
              ? "text-red-600 dark:text-red-400"
              : "text-foreground"
          }`}
        >
          {feedback.message}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground hover:opacity-90 disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save Profile"}
      </button>
    </form>
  );
}
