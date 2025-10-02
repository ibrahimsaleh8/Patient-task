"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslations } from "next-intl";
import SmallLoader from "@/components/SmallLoader";
import { useForm } from "@/components/useForm";

export default function HomePage() {
  const t = useTranslations("Form");
  const {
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
  } = useForm();

  return (
    <div className="flex flex-col gap-6 py-10 items-center">
      <h1 className="text-2xl font-bold">{t("title")}</h1>

      <form
        className="flex flex-col gap-6 lg:w-1/2 md:w-3/4 w-full"
        onSubmit={handleSubmit}>
        {/* Condition */}
        <div className="flex flex-col gap-1">
          <Label htmlFor="condition">{t("condition")}</Label>
          <Input
            id="condition"
            placeholder={t("condition")}
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
          />
          {errors.condition && (
            <p className="text-red-500 text-sm">{errors.condition}</p>
          )}
        </div>

        {/* Language */}
        <div className="flex flex-col gap-1">
          <Label>{t("language")}</Label>
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger>
              <SelectValue placeholder={t("language")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="ar">العربية</SelectItem>
            </SelectContent>
          </Select>
          {errors.language && (
            <p className="text-red-500 text-sm">{errors.language}</p>
          )}
        </div>

        {/* Reading Level */}
        <div className="flex flex-col gap-1">
          <Label>{t("readingLevel")}</Label>
          <Select value={readingLevel} onValueChange={setReadingLevel}>
            <SelectTrigger>
              <SelectValue placeholder={t("readingLevel")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="basic">{t("basic")}</SelectItem>
              <SelectItem value="intermediate">{t("intermediate")}</SelectItem>
              <SelectItem value="advanced">{t("advanced")}</SelectItem>
            </SelectContent>
          </Select>
          {errors.readingLevel && (
            <p className="text-red-500 text-sm">{errors.readingLevel}</p>
          )}
        </div>

        {/* Sources */}
        <div className="flex flex-col gap-2">
          <Label>{t("sources")}</Label>
          {sources.map((src, i) => (
            <div key={i} className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <Input
                  placeholder={`${t("sources")} ${i + 1}`}
                  value={src}
                  onChange={(e) => handleSourceChange(i, e.target.value)}
                />
                {sources.length > 1 && i !== 0 && (
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => handleRemoveSource(i)}>
                    {t("remove")}
                  </Button>
                )}
              </div>
              {errors[`sources.${i}`] && (
                <p className="text-red-500 text-sm">{errors[`sources.${i}`]}</p>
              )}
            </div>
          ))}
          <Button
            type="button"
            className="bg-white text-black w-fit hover:bg-white hover:text-black hover:opacity-85 duration-300"
            onClick={handleAddSource}>
            {t("addSource")}
          </Button>
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="mt-4 bg-green-600 text-white hover:bg-green-700 hover:text-white">
          {loading ? "Loading..." : t("submit")}
        </Button>
      </form>

      <div className="mt-6 lg:w-1/2 md:w-3/4 w-full">
        {apiError && <p className="text-red-500">{apiError}</p>}

        {loading ? (
          <div className="mt-4">
            <SmallLoader />
          </div>
        ) : (
          result && (
            <div className="p-4 border border-borderSoft rounded-md bg-boxBg text-white mt-4 w-full">
              <h2 className="text-xl font-semibold">{result.title}</h2>
              {result.sections.map((section, idx) => (
                <div key={idx} className="mt-4">
                  <h3 className="font-bold">{section.heading}</h3>
                  <p>{section.text}</p>
                  {section.citations?.length > 0 && (
                    <ul className="pl-6 mt-2 text-blue-600">
                      {section.citations.map((c, i) => (
                        <li key={i}>
                          <a href={c} target="_blank" rel="noopener noreferrer">
                            {c}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              <div className="mt-4 text-sm text-gray-500">
                <p>
                  Created at:{" "}
                  {new Date(result.lineage.createdAt).toLocaleString(language)}
                </p>
                <p>Sources count: {result.lineage.sourcesCount}</p>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
