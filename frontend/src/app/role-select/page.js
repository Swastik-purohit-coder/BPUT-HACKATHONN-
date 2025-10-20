"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { saveUserRole } from "@/lib/users";
import styles from "./role-select.module.css";

const years = [
  { value: "1", label: "1st Year B.Tech" },
  { value: "2", label: "2nd Year B.Tech" },
  { value: "3", label: "3rd Year B.Tech" },
  { value: "4", label: "4th Year B.Tech" }
];

const branches = [
  { value: "common", label: "Common First Year" },
  { value: "cse", label: "Computer Science & Engineering (CSE)" },
  { value: "ece", label: "Electronics & Communication (ECE)" },
  { value: "mechanical", label: "Mechanical Engineering" },
  { value: "civil", label: "Civil Engineering" },
  { value: "electrical", label: "Electrical Engineering" }
];

export default function RoleSelectPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState(null);
  const [name, setName] = useState("");
  const [collegeId, setCollegeId] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isLoaded && !user) router.replace("/");
  }, [isLoaded, user, router]);

  const canContinue = useMemo(() => !!role, [role]);
  const canSubmit = useMemo(() => {
    if (!name || !collegeId) return false;
    if (role === "student") return !!selectedYear && !!selectedBranch;
    return true;
  }, [name, collegeId, selectedYear, selectedBranch, role]);

  async function submit() {
    if (!user) return;
    setSaving(true);
    try {
      await saveUserRole({ 
        userId: user.id, 
        role, 
        name, 
        collegeId, 
        year: role === "student" ? selectedYear : undefined,
        branch: role === "student" ? selectedBranch : undefined
      });
      router.replace(role === "student" ? "/student" : "/teacher");
    } catch (e) {
      alert(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles["role-selection-container"]}>
        {step === 1 && (
          <div>
            <h1 className={styles.heading}>Choose your role</h1>
            <div className={styles.roleOptions}>
              <div
                role="button"
                tabIndex={0}
                aria-pressed={role === "student"}
                onClick={() => setRole("student")}
                onKeyDown={(e) => (e.key === "Enter" ? setRole("student") : null)}
                className={`${styles.roleCard} ${role === "student" ? styles.selected : ""}`}
              >
                I am a Student
              </div>
              <div
                role="button"
                tabIndex={0}
                aria-pressed={role === "teacher"}
                onClick={() => setRole("teacher")}
                onKeyDown={(e) => (e.key === "Enter" ? setRole("teacher") : null)}
                className={`${styles.roleCard} ${role === "teacher" ? styles.selected : ""}`}
              >
                I am a Teacher
              </div>
            </div>
            <div className={styles.actions}>
              <button className={styles.continueBtn} disabled={!canContinue} onClick={() => setStep(2)}>
                Continue
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className={styles.formHeading}>Tell us about you</h3>
            <div className={styles.formGrid}>
              <div className={styles.leftContent}>
                <label className={styles.formLabel}>Name<span className={styles.requiredStar}>*</span></label>
                <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
              </div>
              {role === "student" && (
                <>
                  <div>
                    <label className={styles.formLabel}>Select Year<span className={styles.requiredStar}>*</span></label>
                    <select className={styles.select} value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
                      <option value="">Select year</option>
                      {years.map((y) => (
                        <option key={y.value} value={y.value}>{y.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={styles.formLabel}>Select Branch/Specialization<span className={styles.requiredStar}>*</span></label>
                    <select className={styles.select} value={selectedBranch} onChange={(e) => setSelectedBranch(e.target.value)}>
                      <option value="">Select branch</option>
                      {branches.map((b) => (
                        <option key={b.value} value={b.value}>{b.label}</option>
                      ))}
                    </select>
                  </div>
                </>
              )}
              <div>
                <label className={styles.formLabel}>College ID / Roll Number<span className={styles.requiredStar}>*</span></label>
                <input className={styles.input} value={collegeId} onChange={(e) => setCollegeId(e.target.value)} placeholder="College ID or Roll Number" />
                <p className={styles.helperText}>This connects your progress to your college's teacher dashboard. It is private and secure.</p>
              </div>
            </div>
            <div className={styles.buttonRow}>
              <button className={styles.backBtn} onClick={() => setStep(1)} type="button">Back</button>
              <button className={styles.finishBtn} disabled={!canSubmit || saving} onClick={submit} type="button">
                {saving ? "Saving..." : "Finish"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
