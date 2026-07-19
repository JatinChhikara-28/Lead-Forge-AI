"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  CheckCircle2,
  FileUp,
  Globe,
  Loader2,
  Play,
} from "lucide-react";

import {
  useRouter,
} from "next/navigation";

import {
  createScrapingJob,
} from "@/lib/api";

import {
  Button,
} from "@/components/ui/button";

import {
  Card,
} from "@/components/ui/card";

import {
  PageHeader,
} from "@/components/ui/page-header";

import {
  Textarea,
} from "@/components/ui/textarea";


const extractionFields = [
  "Business Name",
  "Contact Name",
  "Email",
  "Phone",
  "Location",
  "Industry",
  "LinkedIn",
  "Instagram",
];


export default function ScraperPage() {

  const router =
    useRouter();


  // ============================================================
  // STATE
  // ============================================================

  const [
    urls,
    setUrls,
  ] = useState("");


  const [
    selectedFields,
    setSelectedFields,
  ] = useState<string[]>(
    extractionFields
  );


  const [
    loading,
    setLoading,
  ] = useState(false);


  const [
    error,
    setError,
  ] = useState<
    string
    | null
  >(null);


  // ============================================================
  // PARSE URL INPUT
  //
  // Supports:
  // - One URL per line
  // - Comma-separated URLs
  // - Windows and Unix line endings
  // ============================================================

  const parsedUrls =
    useMemo(
      () => {

        return urls
          .split(
            /\r?\n|,/
          )
          .map(
            (url) =>
              url.trim()
          )
          .filter(
            Boolean
          );

      },
      [
        urls,
      ]
    );


  // ============================================================
  // TOGGLE EXTRACTION FIELD
  // ============================================================

  function toggleField(
    field: string
  ) {

    setSelectedFields(
      (current) => {

        if (
          current.includes(
            field
          )
        ) {

          return current.filter(
            (item) =>
              item !== field
          );

        }


        return [
          ...current,
          field,
        ];

      }
    );

  }


  // ============================================================
  // START SCRAPING
  // ============================================================

  async function handleStartScraping() {

    if (
      parsedUrls.length
      ===
      0
    ) {

      setError(
        "Enter at least one website URL."
      );

      return;

    }


    if (
      selectedFields.length
      ===
      0
    ) {

      setError(
        "Select at least one extraction field."
      );

      return;

    }


    try {

      setLoading(
        true
      );


      setError(
        null
      );


      // ========================================================
      // IMPORTANT
      //
      // The backend expects:
      //
      // {
      //   urls: string[],
      //   fields: string[]
      // }
      //
      // createScrapingJob() also expects ONE object.
      // ========================================================

      const payload = {

        urls:
          parsedUrls,

        fields:
          selectedFields,

      };


      console.log(
        "[SCRAPER PAGE] Creating job:",
        payload
      );


      const job =
        await createScrapingJob(
          payload
        );


      console.log(
        "[SCRAPER PAGE] Job created:",
        job
      );


      // Go to the jobs page after
      // successful job creation.

      router.push(
        "/jobs"
      );


    } catch (error) {

      console.error(
        "[SCRAPER PAGE] Failed to create job:",
        error
      );


      setError(

        error
        instanceof Error

          ? error.message

          : (
              "Something went wrong "
              +
              "while creating the "
              +
              "scraping job."
            )

      );


    } finally {

      setLoading(
        false
      );

    }

  }


  // ============================================================
  // RENDER
  // ============================================================

  return (

    <div
      className="
        space-y-8
      "
    >

      <PageHeader

        title="
          URL Scraper
        "

        description="
          Extract structured lead information
          from business websites.
        "

      />


      {/* ERROR MESSAGE */}

      {
        error
        &&
        (

          <div
            className="
              rounded-xl
              border
              border-red-500/20
              bg-red-500/10
              p-4
              text-sm
              text-red-400
            "
          >

            {
              error
            }

          </div>

        )
      }


      <div
        className="
          grid
          gap-6
          xl:grid-cols-[1.5fr_1fr]
        "
      >

        {/* URL INPUT */}

        <Card
          className="
            p-6
          "
        >

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <div
              className="
                flex
                size-10
                items-center
                justify-center
                rounded-xl
                bg-violet-500/10
              "
            >

              <Globe
                className="
                  size-5
                  text-violet-400
                "
              />

            </div>


            <div>

              <h2
                className="
                  font-medium
                  text-white
                "
              >

                Add website URLs

              </h2>


              <p
                className="
                  text-sm
                  text-zinc-600
                "
              >

                Enter one URL per line.

              </p>

            </div>

          </div>


          <Textarea

            value={
              urls
            }

            onChange={
              (event) =>
                setUrls(
                  event
                    .target
                    .value
                )
            }

            className="
              mt-6
              min-h-[300px]
            "

            placeholder={
              "https://company1.com\n"
              +
              "https://company2.com\n"
              +
              "https://company3.com"
            }

          />


          <div
            className="
              mt-3
              flex
              items-center
              justify-between
            "
          >

            <p
              className="
                text-xs
                text-zinc-600
              "
            >

              {
                parsedUrls.length
              }

              {" "}

              {
                parsedUrls.length
                ===
                1

                  ? "URL detected"

                  : "URLs detected"
              }

            </p>


            <button

              type="button"

              className="
                flex
                items-center
                gap-2
                text-xs
                text-violet-400
              "

            >

              <FileUp
                className="
                  size-4
                "
              />

              Upload CSV

            </button>

          </div>

        </Card>


        {/* EXTRACTION SETTINGS */}

        <Card
          className="
            p-6
          "
        >

          <h2
            className="
              font-medium
              text-white
            "
          >

            Extraction settings

          </h2>


          <p
            className="
              mt-1
              text-sm
              text-zinc-600
            "
          >

            Select the data you want
            to collect.

          </p>


          <div
            className="
              mt-6
              space-y-3
            "
          >

            {
              extractionFields.map(
                (field) => {

                  const selected =
                    selectedFields.includes(
                      field
                    );


                  return (

                    <button

                      type="button"

                      key={
                        field
                      }

                      onClick={
                        () =>
                          toggleField(
                            field
                          )
                      }

                      className="
                        flex
                        w-full
                        items-center
                        justify-between
                        rounded-xl
                        border
                        border-white/[0.06]
                        bg-white/[0.02]
                        p-3.5
                        text-left
                        transition
                        hover:bg-white/[0.04]
                      "

                    >

                      <span
                        className="
                          text-sm
                          text-zinc-300
                        "
                      >

                        {
                          field
                        }

                      </span>


                      <div
                        className={

                          selected

                            ? (
                                "flex size-5 "
                                +
                                "items-center "
                                +
                                "justify-center "
                                +
                                "rounded-md "
                                +
                                "bg-violet-600"
                              )

                            : (
                                "size-5 "
                                +
                                "rounded-md "
                                +
                                "border "
                                +
                                "border-white/10"
                              )

                        }
                      >

                        {
                          selected
                          &&
                          (

                            <CheckCircle2
                              className="
                                size-3.5
                                text-white
                              "
                            />

                          )
                        }

                      </div>

                    </button>

                  );

                }
              )
            }

          </div>


          <Button

            size="lg"

            className="
              mt-6
              w-full
            "

            disabled={

              parsedUrls.length
              ===
              0

              ||

              selectedFields.length
              ===
              0

              ||

              loading

            }

            onClick={
              handleStartScraping
            }

          >

            {
              loading

                ? (

                  <>

                    <Loader2
                      className="
                        size-4
                        animate-spin
                      "
                    />

                    Creating Job...

                  </>

                )

                : (

                  <>

                    <Play
                      className="
                        size-4
                      "
                    />

                    Start Scraping


                    {
                      parsedUrls.length
                      >
                      0
                      &&
                      (

                        ` (${parsedUrls.length})`

                      )
                    }

                  </>

                )
            }

          </Button>

        </Card>

      </div>

    </div>

  );

}