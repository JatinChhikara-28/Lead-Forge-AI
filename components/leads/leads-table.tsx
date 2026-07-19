"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  ExternalLink,
  Search,
  MoreHorizontal,
  Trash2,
} from "lucide-react";

import type {
  Lead,
} from "@/lib/api";

import {
  Badge,
} from "@/components/ui/badge";

import {
  Input,
} from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";


interface LeadsTableProps {

  leads: Lead[];

  onLeadSelect?: (
    lead: Lead
  ) => void;

  onDeleteLead?: (
    lead: Lead
  ) => void;

}


export function LeadsTable({
  leads,
  onLeadSelect,
  onDeleteLead,
}: LeadsTableProps) {

  // ============================================================
  // STATE
  // ============================================================

  const [
    search,
    setSearch,
  ] = useState("");


  // ============================================================
  // FILTER LEADS
  // ============================================================

  const filteredLeads =
    useMemo(
      () => {

        const query =
          search
            .trim()
            .toLowerCase();


        if (!query) {

          return leads;

        }


        return leads.filter(
          (
            lead
          ) => {

            const searchableValues = [

              lead.business_name,

              

              lead.email,

              lead.phone,

              lead.industry,

              lead.city,

              lead.country,

              lead.domain,

              lead.qualification_status,

              lead.outreach_status,

              lead.status,

            ];


            return searchableValues

              .filter(
                (
                  value
                ): value is string =>
                  Boolean(
                    value
                  )
              )

              .some(
                (
                  value
                ) =>
                  value
                    .toLowerCase()
                    .includes(
                      query
                    )
              );

          }
        );

      },
      [
        search,
        leads,
      ]
    );


  // ============================================================
  // OPEN LEAD
  // ============================================================

  function handleLeadClick(
    lead: Lead
  ) {

    onLeadSelect?.(
      lead
    );

  }


  // ============================================================
  // KEYBOARD ACCESSIBILITY
  // ============================================================

  function handleLeadKeyDown(
    event:
      React.KeyboardEvent<
        HTMLTableRowElement
      >,
    lead: Lead
  ) {

    if (
      event.key === "Enter"
      ||
      event.key === " "
    ) {

      event.preventDefault();

      onLeadSelect?.(
        lead
      );

    }

  }


  // ============================================================
  // RENDER
  // ============================================================

  return (

    <div>

      {/* ======================================================
          SEARCH
      ====================================================== */}

      <div
        className="
          border-b
          border-white/[0.06]
          p-4
        "
      >

        <div
          className="
            relative
            max-w-sm
          "
        >

          <Search
            className="
              absolute
              left-3
              top-1/2
              size-4
              -translate-y-1/2
              text-zinc-600
            "
          />


          <Input

            value={
              search
            }

            onChange={
              (
                event
              ) =>
                setSearch(
                  event.target.value
                )
            }

            placeholder="
              Search leads...
            "

            className="
              pl-10
            "

          />

        </div>

      </div>


      {/* ======================================================
          TABLE
      ====================================================== */}

      <div
        className="
          overflow-x-auto
        "
      >

        <table
          className="
            w-full
            text-left
          "
        >

          <thead>

            <tr
              className="
                border-b
                border-white/[0.06]
                text-xs
                uppercase
                tracking-wider
                text-zinc-600
              "
            >

              <th
                className="
                  px-5
                  py-4
                  font-medium
                "
              >
                Company
              </th>


              


              <th
                className="
                  px-5
                  py-4
                  font-medium
                "
              >
                Email
              </th>


              <th
                className="
                  px-5
                  py-4
                  font-medium
                "
              >
                Phone
              </th>


              <th
                className="
                  px-5
                  py-4
                  font-medium
                "
              >
                Score
              </th>


              <th
                className="
                  px-5
                  py-4
                  font-medium
                "
              >
                Qualification
              </th>


              <th
                className="
                  px-5
                  py-4
                  font-medium
                "
              >
                Outreach
              </th>

              <th
                className="\n                  px-5\n                  py-4\n                  text-right\n                  font-medium\n                "
              >
                Actions
              </th>

            </tr>

          </thead>


          <tbody>

            {
              filteredLeads.map(
                (
                  lead
                ) => {

                  const qualificationStatus =

                    lead.qualification_status
                    ??
                    lead.status
                    ??
                    "Unqualified";


                  const outreachStatus =

                    lead.outreach_status
                    ??
                    "Not Started";


                  return (

                    <tr

                      key={
                        lead.id
                      }

                      onClick={
                        () =>
                          handleLeadClick(
                            lead
                          )
                      }

                      onKeyDown={
                        (
                          event
                        ) =>
                          handleLeadKeyDown(
                            event,
                            lead
                          )
                      }

                      tabIndex={
                        onLeadSelect
                          ? 0
                          : undefined
                      }

                      role={
                        onLeadSelect
                          ? "button"
                          : undefined
                      }

                      className={`
                        border-b
                        border-white/[0.04]
                        transition

                        ${
                          onLeadSelect

                            ? `
                                cursor-pointer
                                hover:bg-white/[0.03]
                                focus:bg-white/[0.03]
                                focus:outline-none
                              `

                            : `
                                hover:bg-white/[0.02]
                              `
                        }
                      `}

                    >

                      {/* ======================================
                          COMPANY
                      ====================================== */}

                      <td
                        className="
                          px-5
                          py-4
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
                              size-9
                              shrink-0
                              items-center
                              justify-center
                              rounded-lg
                              bg-violet-500/10
                              text-sm
                              font-semibold
                              text-violet-400
                            "
                          >

                            {
                              lead
                                .business_name
                                ?.charAt(0)
                                ?.toUpperCase()

                              ??
                              "?"
                            }

                          </div>


                          <div
                            className="
                              min-w-0
                            "
                          >

                            <p
                              className="
                                max-w-56
                                truncate
                                text-sm
                                font-medium
                                text-white
                              "
                              title={
                                lead.business_name
                                ??
                                "Unknown Business"
                              }
                            >

                              {
                                lead.business_name
                                ??
                                "Unknown Business"
                              }

                            </p>


                            {
                              lead.website
                              &&
                              (

                                <a

                                  href={
                                    lead.website
                                  }

                                  target="_blank"

                                  rel="noreferrer"

                                  onClick={
                                    (
                                      event
                                    ) =>
                                      event.stopPropagation()
                                  }

                                  onKeyDown={
                                    (
                                      event
                                    ) =>
                                      event.stopPropagation()
                                  }

                                  className="
                                    mt-1
                                    flex
                                    w-fit
                                    items-center
                                    gap-1
                                    text-xs
                                    text-zinc-600
                                    transition
                                    hover:text-violet-400
                                  "

                                >

                                  Visit website

                                  <ExternalLink
                                    className="
                                      size-3
                                    "
                                  />

                                </a>

                              )
                            }

                          </div>

                        </div>

                      </td>


                      {/* ======================================
                          CONTACT
                      ====================================== */}

                      

                      {/* ======================================
                          EMAIL
                      ====================================== */}

                      <td
                        className="
                          max-w-56
                          px-5
                          py-4
                          text-sm
                          text-zinc-400
                        "
                      >

                        {
                          lead.email

                            ? (

                              <a

                                href={
                                  `mailto:${lead.email}`
                                }

                                onClick={
                                  (
                                    event
                                  ) =>
                                    event.stopPropagation()
                                }

                                onKeyDown={
                                  (
                                    event
                                  ) =>
                                    event.stopPropagation()
                                }

                                className="
                                  block
                                  truncate
                                  transition
                                  hover:text-violet-400
                                "

                                title={
                                  lead.email
                                }

                              >

                                {
                                  lead.email
                                }

                              </a>

                            )

                            : "—"
                        }

                      </td>


                      {/* ======================================
                          PHONE
                      ====================================== */}

                      <td
                        className="
                          px-5
                          py-4
                          text-sm
                          text-zinc-400
                        "
                      >

                        {
                          lead.phone

                            ? (

                              <a

                                href={
                                  `tel:${lead.phone}`
                                }

                                onClick={
                                  (
                                    event
                                  ) =>
                                    event.stopPropagation()
                                }

                                onKeyDown={
                                  (
                                    event
                                  ) =>
                                    event.stopPropagation()
                                }

                                className="
                                  transition
                                  hover:text-violet-400
                                "

                              >

                                {
                                  lead.phone
                                }

                              </a>

                            )

                            : "—"
                        }

                      </td>


                      {/* ======================================
                          SCORE
                      ====================================== */}

                      <td
                        className="
                          px-5
                          py-4
                        "
                      >

                        <div
                          className="
                            flex
                            items-center
                            gap-2
                          "
                        >

                          <span

                            className={

                              lead.score
                              >=
                              80

                                ? `
                                    text-sm
                                    font-medium
                                    text-emerald-400
                                  `

                                : lead.score
                                  >=
                                  50

                                  ? `
                                      text-sm
                                      font-medium
                                      text-amber-400
                                    `

                                  : `
                                      text-sm
                                      font-medium
                                      text-zinc-500
                                    `

                            }

                          >

                            {
                              lead.score
                            }

                          </span>


                          <span
                            className="
                              text-xs
                              text-zinc-700
                            "
                          >
                            /100
                          </span>

                        </div>

                      </td>


                      {/* ======================================
                          QUALIFICATION STATUS
                      ====================================== */}

                      <td
                        className="
                          px-5
                          py-4
                        "
                      >

                        <Badge

                          variant={

                            qualificationStatus
                            ===
                            "Qualified"

                              ? "success"

                              : qualificationStatus
                                ===
                                "Review"

                                ? "purple"

                                : "default"

                          }

                        >

                          {
                            qualificationStatus
                          }

                        </Badge>

                      </td>


                      {/* ======================================
                          OUTREACH STATUS
                      ====================================== */}

                      <td
                        className="
                          px-5
                          py-4
                        "
                      >

                        <Badge

                          variant={

                            outreachStatus
                            ===
                            "Replied"

                            ||

                            outreachStatus
                            ===
                            "Converted"

                              ? "success"

                              : outreachStatus
                                ===
                                "Approved"

                                ||

                                outreachStatus
                                ===
                                "Queued"

                                ||

                                outreachStatus
                                ===
                                "Sent"

                                ? "purple"

                                : "default"

                          }

                        >

                          {
                            outreachStatus
                          }

                        </Badge>

                      </td>

                      <td className="px-5 py-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" onClick={(e)=>e.stopPropagation()}>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={(e)=>{e.stopPropagation();onLeadSelect?.(lead);}}>
                              View Details
                            </DropdownMenuItem>
                            {lead.website && (
                              <DropdownMenuItem onClick={(e)=>{e.stopPropagation();window.open(lead.website!, "_blank");}}>
                                Visit Website
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem className="text-red-500" onClick={(e)=>{e.stopPropagation();onDeleteLead?.(lead);}}>
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete Lead
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>

                    </tr>

                  );

                }
              )
            }


            {/* ==================================================
                NO SEARCH RESULTS
            ================================================== */}

            {
              filteredLeads.length
              ===
              0
              &&
              (

                <tr>

                  <td
                    colSpan={
                      7
                    }
                    className="
                      px-5
                      py-16
                      text-center
                    "
                  >

                    <p
                      className="
                        text-sm
                        font-medium
                        text-zinc-400
                      "
                    >
                      No matching leads found
                    </p>


                    <p
                      className="
                        mt-1
                        text-xs
                        text-zinc-600
                      "
                    >
                      Try a different search term.
                    </p>

                  </td>

                </tr>

              )
            }

          </tbody>

        </table>

      </div>

    </div>

  );
}