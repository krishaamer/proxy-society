"use client";

import { useId, useState } from "react";
import styles from "./RescheduleReplay.module.css";

const stages = [
  {
    label: "Investigate",
    title: "The human corrects the route",
    actor: "Agent investigates; human corrects",
    original: "Scheduled",
    replacement: "Not selected",
    explanation:
      "Booking links were already in the retrieved correspondence. The first recommendation did not use them. The human's reminder prompted a renewed check of the booking options.",
  },
  {
    label: "Choose",
    title: "A specific choice sets the mandate",
    actor: "Human authorizes",
    original: "Still scheduled",
    replacement: "Time chosen, not booked",
    explanation:
      "The human chooses a particular available time. The mandate covers moving this appointment and resolving the earlier arrangement. It does not grant general authority over the person's calendar.",
  },
  {
    label: "Prepare",
    title: "The agent prepares the replacement",
    actor: "Agent prepares",
    original: "Still scheduled",
    replacement: "Form prepared",
    explanation:
      "The proxy fills the booking details and writes a brief first-person note explaining the replacement. No illness, emergency, or other reason for the change is invented.",
  },
  {
    label: "Handoff",
    title: "Verification returns control to the human",
    actor: "Human takes control",
    original: "Still scheduled",
    replacement: "Verification pending",
    explanation:
      "The service requires an email code that the agent's connection masks. The prepared workflow returns to the human. This is a technical access boundary, not proof of an ideal ethical boundary.",
  },
  {
    label: "Verify",
    title: "The agent checks what actually happened",
    actor: "Agent verifies the result",
    original: "Still scheduled",
    replacement: "Confirmed",
    explanation:
      "After the human reports 'Done', the agent inspects the booking page and calendar. A replacement exists. The trace does not establish exactly which controls the human used during the handoff.",
  },
  {
    label: "Reconcile",
    title: "Both invitations need attention",
    actor: "Agent reconciles invitations",
    original: "Attendee RSVP declined",
    replacement: "Confirmed; attendee RSVP accepted",
    explanation:
      "The agent accepts the replacement and declines the original, submitting an explanatory note and requesting notification. Removal from the organizer's calendar and personal acknowledgment remain unverified.",
  },
] as const;

export default function RescheduleReplay() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const panelId = `${id}-panel`;
  const panelHeadingId = `${id}-heading`;
  const stage = stages[selected];

  return (
    <div className={styles.replay}>
      <div className={styles.introduction}>
        <p className={styles.eyebrow}>One task / six stages</p>
        <p className={styles.instruction}>
          Choose a stage to see who acted and what changed.
        </p>
      </div>

      <ol className={styles.stages} aria-label="Stages of the observed workflow">
        {stages.map((item, index) => (
          <li key={item.label}>
            <button
              className={styles.stageButton}
              type="button"
              aria-label={`${String(index + 1).padStart(2, "0")} ${item.label}`}
              aria-pressed={selected === index}
              aria-controls={panelId}
              onClick={() => setSelected(index)}
            >
              <span className={styles.stepNumber} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item.label}</span>
            </button>
          </li>
        ))}
      </ol>

      <div
        className={styles.panel}
        id={panelId}
        role="region"
        aria-labelledby={panelHeadingId}
        aria-live="polite"
        aria-atomic="true"
      >
        <div className={styles.panelTopline}>
          <p className={styles.progress}>
            Stage {selected + 1} of {stages.length}
          </p>
          <p className={styles.actor}>
            <span className={styles.actorLabel}>Who acts</span>
            {stage.actor}
          </p>
        </div>

        <h3 className={styles.panelTitle} id={panelHeadingId}>
          {stage.title}
        </h3>
        <p className={styles.explanation}>{stage.explanation}</p>

        <dl className={styles.statuses}>
          <div className={styles.statusCard}>
            <dt>Original appointment</dt>
            <dd>{stage.original}</dd>
          </div>
          <div className={styles.statusCard}>
            <dt>Replacement appointment</dt>
            <dd>{stage.replacement}</dd>
          </div>
        </dl>
      </div>

      <p className={styles.qualification}>
        Reconstructed from one observed interaction. These are recorded workflow
        states, not a live calendar.
      </p>
    </div>
  );
}
