"use client";

import type {
  ReactNode,
} from "react";

import {
  Building2,
  Check,
  ExternalLink,
  LinkIcon,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  X,
} from "lucide-react";

import {
  updateLeadStatus,
} from "@/lib/api";

import type {
  Lead,
  OutreachStatus,
} from "@/lib/api";


type LeadDetailsDrawerProps = {
  lead: Lead | null;

  onClose: () => void;

  onUpdated?: (
    updatedLead: Lead
  ) => void;
};


export default function LeadDetailsDrawer({
  lead,
  onClose,
  onUpdated,
}: LeadDetailsDrawerProps) {

  if (!lead) {
    return null;
  }


  // ============================================================
  // UPDATE OUTREACH STATUS
  // ============================================================

  async function changeStatus(
    status: OutreachStatus
  ) {

    if (!lead) {
      return;
    }


    try {

      const updatedLead =
        await updateLeadStatus(
          lead.id,
          status
        );


      onUpdated?.(
        updatedLead
      );


      onClose();

    } catch (error) {

      console.error(
        "Failed to update lead status:",
        error
      );

    }

  }


  // ============================================================
  // LOCATION
  // ============================================================

  const location = [
    lead.city,
    lead.country,
  ]
    .filter(Boolean)
    .join(", ");


  // ============================================================
  // RENDER
  // ============================================================

  return (

    <div
      className="
        fixed
        inset-0
        z-50
        flex
        justify-end
        bg-black/60
        backdrop-blur-sm
      "
    >

      {/* ======================================================
          BACKDROP
      ====================================================== */}

      <button
        type="button"
        className="
          absolute
          inset-0
          cursor-default
        "
        onClick={
          onClose
        }
        aria-label="Close lead details"
      />


      {/* ======================================================
          DRAWER
      ====================================================== */}

      <aside
        className="
          relative
          z-10
          h-full
          w-full
          max-w-xl
          overflow-y-auto
          border-l
          border-white/10
          bg-zinc-950
          p-6
          text-white
          shadow-2xl
        "
      >

        {/* ====================================================
            HEADER
        ==================================================== */}

        <div
          className="
            flex
            items-start
            justify-between
            gap-4
          "
        >

          <div>

            <p
              className="
                text-sm
                text-zinc-500
              "
            >
              Lead Details
            </p>


            <h2
              className="
                mt-1
                text-2xl
                font-semibold
              "
            >
              {
                lead.business_name
                ??
                "Unknown Business"
              }
            </h2>


            {
              lead.domain
              &&
              (

                <p
                  className="
                    mt-1
                    text-sm
                    text-zinc-500
                  "
                >
                  {
                    lead.domain
                  }
                </p>

              )
            }

          </div>


          <button
            type="button"
            onClick={
              onClose
            }
            className="
              rounded-xl
              border
              border-white/10
              p-2
              text-zinc-400
              transition
              hover:bg-white/5
              hover:text-white
            "
            aria-label="Close lead details"
          >

            <X
              size={18}
            />

          </button>

        </div>


        {/* ====================================================
            METRICS
        ==================================================== */}

        <div
          className="
            mt-6
            grid
            grid-cols-1
            gap-3
            sm:grid-cols-3
          "
        >

          <Metric
            label="Score"
            value={
              `${lead.score}/100`
            }
          />


          <Metric
            label="Qualification"
            value={
              lead.qualification_status
              ??
              lead.status
              ??
              "Unknown"
            }
          />


          <Metric
            label="Outreach"
            value={
              lead.outreach_status
              ??
              "Not Started"
            }
          />

        </div>


        {/* ====================================================
            CONTACT INFORMATION
        ==================================================== */}

        <section
          className="
            mt-6
            rounded-2xl
            border
            border-white/10
            bg-white/[0.03]
            p-5
          "
        >

          <h3
            className="
              font-medium
            "
          >
            Contact
          </h3>


          <div
            className="
              mt-4
              space-y-4
              text-sm
            "
          >

            


            <InfoRow
              icon={
                <Mail
                  size={17}
                />
              }
              value={
                lead.email
                ??
                "No email found"
              }
            />


            <InfoRow
              icon={
                <Phone
                  size={17}
                />
              }
              value={
                lead.phone
                ??
                "No phone found"
              }
            />


            <InfoRow
              icon={
                <MapPin
                  size={17}
                />
              }
              value={
                location
                ||
                "Location unavailable"
              }
            />

          </div>

        </section>


        {/* ====================================================
            BUSINESS INTELLIGENCE
        ==================================================== */}

        <section
          className="
            mt-4
            rounded-2xl
            border
            border-white/10
            bg-white/[0.03]
            p-5
          "
        >

          <div
            className="
              flex
              items-center
              justify-between
              gap-4
            "
          >

            <h3
              className="
                font-medium
              "
            >
              Business Intelligence
            </h3>


            {
              lead.ai_enriched
              &&
              (

                <span
                  className="
                    flex
                    shrink-0
                    items-center
                    gap-1
                    rounded-full
                    bg-violet-500/10
                    px-2
                    py-1
                    text-xs
                    text-violet-300
                  "
                >

                  <Sparkles
                    size={12}
                  />

                  AI enriched

                </span>

              )
            }

          </div>


          <p
            className="
              mt-4
              text-sm
              leading-6
              text-zinc-400
            "
          >
            {
              lead.description
              ??
              "No description available."
            }
          </p>


          <div
            className="
              mt-4
              text-sm
              text-zinc-400
            "
          >

            Industry:{" "}

            <span
              className="
                text-white
              "
            >
              {
                lead.industry
                ??
                "Unknown"
              }
            </span>

          </div>


          {
            lead.ai_enriched
            &&
            (

              <div
                className="
                  mt-3
                  text-xs
                  text-zinc-500
                "
              >

                Enriched using{" "}

                {
                  lead.ai_provider
                  ??
                  "AI"
                }


                {
                  lead.ai_model
                  &&
                  (

                    <>
                      {" "}
                      ·{" "}
                      {
                        lead.ai_model
                      }
                    </>

                  )
                }

              </div>

            )
          }

        </section>


        {/* ====================================================
            EXTERNAL LINKS
        ==================================================== */}

        <section
          className="
            mt-4
            space-y-3
          "
        >

          <a
            href={
              lead.website
            }
            target="_blank"
            rel="noreferrer"
            className="
              flex
              items-center
              justify-between
              rounded-2xl
              border
              border-white/10
              p-4
              text-sm
              text-zinc-300
              transition
              hover:bg-white/5
              hover:text-white
            "
          >

            Visit website

            <ExternalLink
              size={16}
            />

          </a>


          {
            lead.linkedin_url
            &&
            (

              <a
                href={
                  lead.linkedin_url
                }
                target="_blank"
                rel="noreferrer"
                className="
                  flex
                  items-center
                  justify-between
                  rounded-2xl
                  border
                  border-white/10
                  p-4
                  text-sm
                  text-zinc-300
                  transition
                  hover:bg-white/5
                  hover:text-white
                "
              >

                LinkedIn

                <LinkIcon
                  size={16}
                />

              </a>

            )
          }

        </section>


        {/* ====================================================
            ACTIONS
        ==================================================== */}

        <div
          className="
            mt-8
            grid
            grid-cols-2
            gap-3
          "
        >

          <button
            type="button"
            onClick={
              () =>
                changeStatus(
                  "Rejected"
                )
            }
            className="
              flex
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-red-500/20
              bg-red-500/10
              px-4
              py-3
              text-sm
              text-red-300
              transition
              hover:bg-red-500/20
            "
          >

            <X
              size={16}
            />

            Reject

          </button>


          <button
            type="button"
            onClick={
              () =>
                changeStatus(
                  "Approved"
                )
            }
            className="
              flex
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-white
              px-4
              py-3
              text-sm
              font-medium
              text-black
              transition
              hover:bg-zinc-200
            "
          >

            <Check
              size={16}
            />

            Approve

          </button>

        </div>

      </aside>

    </div>

  );

}


// ============================================================
// METRIC COMPONENT
// ============================================================


function Metric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {

  return (

    <div
      className="
        rounded-xl
        border
        border-white/10
        bg-white/[0.03]
        p-3
      "
    >

      <p
        className="
          text-xs
          text-zinc-500
        "
      >
        {
          label
        }
      </p>


      <p
        className="
          mt-1
          truncate
          text-sm
          font-medium
        "
        title={
          value
        }
      >
        {
          value
        }
      </p>

    </div>

  );

}


// ============================================================
// INFO ROW COMPONENT
// ============================================================


function InfoRow({
  icon,
  value,
}: {
  icon: ReactNode;
  value: string;
}) {

  return (

    <div
      className="
        flex
        items-center
        gap-3
      "
    >

      <span
        className="
          shrink-0
          text-zinc-500
        "
      >
        {
          icon
        }
      </span>


      <span
        className="
          min-w-0
          break-words
          text-zinc-300
        "
      >
        {
          value
        }
      </span>

    </div>

  );

}