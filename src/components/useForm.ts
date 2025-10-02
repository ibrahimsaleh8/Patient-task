import { PatientEducationResult } from "@/lib/types";
import { useTranslations } from "next-intl";
import { useState } from "react";

export const useForm = () => {
  const t = useTranslations("Form");

  const [condition, setCondition] = useState("");
  const [language, setLanguage] = useState("en");
  const [readingLevel, setReadingLevel] = useState("basic");
  const [sources, setSources] = useState<string[]>([""]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PatientEducationResult | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleAddSource = () => {
    setSources([...sources, ""]);
  };

  const handleRemoveSource = (index: number) => {
    const newSources = sources.filter((_, i) => i !== index);
    setSources(newSources);
  };

  const handleSourceChange = (index: number, value: string) => {
    const newSources = [...sources];
    newSources[index] = value;
    setSources(newSources);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    const urlRegex = /^(https?:\/\/)?([\w.-]+)\.([a-z]{2,})(\/\S*)?$/i;

    if (!condition.trim()) {
      newErrors.condition = t("errors.conditionRequired");
    }

    if (!["en", "ar"].includes(language)) {
      newErrors.language = t("errors.languageRequired");
    }

    if (!["basic", "intermediate", "advanced"].includes(readingLevel)) {
      newErrors.readingLevel = t("errors.readingLevelRequired");
    }

    sources.forEach((src, index) => {
      if (!src.trim()) {
        newErrors[`sources.${index}`] = t("errors.invalidSource");
      } else if (!urlRegex.test(src)) {
        newErrors[`sources.${index}`] = t("errors.invalidSource");
      }
    });

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    setApiError(null);
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          condition,
          language,
          readingLevel,
          sources,
        }),
      });

      if (!res.ok) throw new Error("Failed to fetch data");
      const data: PatientEducationResult = await res.json();
      setResult(data);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setApiError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return {
    handleSubmit,
    handleSourceChange,
    handleRemoveSource,
    handleAddSource,
    apiError,
    result,
    loading,
    errors,
    setReadingLevel,
    setLanguage,
    setCondition,
    condition,
    language,
    readingLevel,
    sources,
  };
};
