import { useEffect, useState, type FormEvent } from "react";
import type { CoworkerClient } from "@rukh/coworker-client";
import { type RestaurantReservationSurface } from "@rukh/coworker-client";
import { Button } from "@rukh/design-system";
import {
  cwErrorClass,
  cwFieldLabelClass,
  cwFineprintClass,
  cwInputClass,
  cwPrimaryCompactClass,
  cwTextareaClass,
} from "./uiClasses";
const errorMessage = (error: unknown) =>
  error instanceof Error
    ? error.message
    : "This reservation review could not be created.";

export default function RestaurantReservationForm({
  client,
  onCreated,
}: {
  client: CoworkerClient;
  onCreated: (surface: RestaurantReservationSurface) => void;
}) {
  const [available, setAvailable] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const [restaurantId, setRestaurantId] = useState("");
  const [restaurantName, setRestaurantName] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [timeZone, setTimeZone] = useState(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
  );
  const [partySize, setPartySize] = useState("2");
  const [seating, setSeating] = useState<
    "default" | "hightop" | "bar" | "counter" | "outdoor"
  >("default");
  const [diningAreaId, setDiningAreaId] = useState("");
  const [environment, setEnvironment] = useState<"" | "Indoor" | "Outdoor">("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [specialRequest, setSpecialRequest] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [contactSharing, setContactSharing] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    client
      .connections(controller.signal)
      .then((value) => {
        if (controller.signal.aborted) return;
        setAvailable(
          value.enabled &&
            value.personal_transactions_enabled &&
            value.restaurant_reservations_enabled &&
            (value.transaction_operations ?? []).includes(
              "opentable:restaurant_reservation_create",
            ),
        );
        setLoaded(true);
      })
      .catch((failure) => {
        if (!controller.signal.aborted) {
          setError(errorMessage(failure));
          setLoaded(true);
        }
      });
    return () => controller.abort();
  }, [client]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!available || busy || !termsAccepted || !contactSharing) return;
    setBusy(true);
    setError("");
    try {
      const rid = Number(restaurantId);
      const party = Number(partySize);
      const area = diningAreaId ? Number(diningAreaId) : null;
      if (!Number.isSafeInteger(rid) || rid < 1)
        throw new Error("Enter a valid OpenTable restaurant ID.");
      if (!Number.isSafeInteger(party) || party < 1 || party > 20)
        throw new Error("Party size must be 1–20.");
      if (area !== null && (!Number.isSafeInteger(area) || area < 1))
        throw new Error("Dining area ID must be a positive number.");
      if (!dateTime)
        throw new Error("Choose the exact reservation date and time.");
      const surface = await client.createRestaurantReservation(
        {
          restaurant_id: rid,
          restaurant_name: restaurantName,
          date_time: dateTime,
          time_zone: timeZone,
          party_size: party,
          reservation_attribute: seating,
          dining_area_id: area,
          environment: environment || null,
          guest_first_name: firstName,
          guest_last_name: lastName,
          guest_email: email,
          guest_phone_number: phone,
          guest_phone_country_code: country.toUpperCase(),
          special_request: specialRequest,
          opentable_terms_accepted: true,
          opentable_terms_version: "2026-07-22",
          guest_contact_sharing_approved: true,
        },
        crypto.randomUUID(),
      );
      onCreated(surface);
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy(false);
    }
  }

  if (!loaded)
    return (
      <p className="m-0 text-[12px] text-muted-foreground">
        Checking restaurant reservation availability…
      </p>
    );
  if (!available) return null;

  return (
    <form
      className="gap-3.5 pt-4 grid border-t border-border"
      onSubmit={submit}
    >
      <h3 className="m-0 font-semibold text-[15px] text-foreground">
        New OpenTable reservation review
      </h3>
      <p className={cwFineprintClass}>
        Shuddho checks the exact requested slot first. Creating this review does
        not book a table. Only a later separately approved ExternalAction can
        submit one standard no-payment reservation.
      </p>
      {error && (
        <p className={cwErrorClass} role="alert">
          {error}
        </p>
      )}
      <label className={cwFieldLabelClass}>
        OpenTable restaurant ID
        <input
          className={cwInputClass}
          inputMode="numeric"
          value={restaurantId}
          required
          onChange={(event) => setRestaurantId(event.target.value)}
        />
      </label>
      <label className={cwFieldLabelClass}>
        Restaurant name
        <input
          className={cwInputClass}
          value={restaurantName}
          required
          maxLength={300}
          onChange={(event) => setRestaurantName(event.target.value)}
        />
      </label>
      <label className={cwFieldLabelClass}>
        Reservation date and time
        <input
          className={cwInputClass}
          type="datetime-local"
          step={900}
          value={dateTime}
          required
          onChange={(event) => setDateTime(event.target.value)}
        />
      </label>
      <label className={cwFieldLabelClass}>
        IANA time zone
        <input
          className={cwInputClass}
          value={timeZone}
          required
          maxLength={80}
          onChange={(event) => setTimeZone(event.target.value)}
        />
      </label>
      <label className={cwFieldLabelClass}>
        Party size
        <input
          className={cwInputClass}
          inputMode="numeric"
          min={1}
          max={20}
          value={partySize}
          required
          onChange={(event) => setPartySize(event.target.value)}
        />
      </label>
      <label className={cwFieldLabelClass}>
        Seating
        <select
          className={cwInputClass}
          value={seating}
          onChange={(event) => setSeating(event.target.value as typeof seating)}
        >
          <option value="default">Standard / default</option>
          <option value="hightop">High-top</option>
          <option value="bar">Bar</option>
          <option value="counter">Counter</option>
          <option value="outdoor">Outdoor</option>
        </select>
      </label>
      <label className={cwFieldLabelClass}>
        Dining area ID (optional)
        <input
          className={cwInputClass}
          inputMode="numeric"
          value={diningAreaId}
          onChange={(event) => setDiningAreaId(event.target.value)}
        />
      </label>
      <label className={cwFieldLabelClass}>
        Environment (optional)
        <select
          className={cwInputClass}
          value={environment}
          onChange={(event) =>
            setEnvironment(event.target.value as typeof environment)
          }
        >
          <option value="">Any approved environment</option>
          <option value="Indoor">Indoor</option>
          <option value="Outdoor">Outdoor</option>
        </select>
      </label>
      <label className={cwFieldLabelClass}>
        Guest first name
        <input
          className={cwInputClass}
          value={firstName}
          required
          maxLength={100}
          autoComplete="given-name"
          onChange={(event) => setFirstName(event.target.value)}
        />
      </label>
      <label className={cwFieldLabelClass}>
        Guest last name
        <input
          className={cwInputClass}
          value={lastName}
          required
          maxLength={100}
          autoComplete="family-name"
          onChange={(event) => setLastName(event.target.value)}
        />
      </label>
      <label className={cwFieldLabelClass}>
        Guest email
        <input
          className={cwInputClass}
          type="email"
          value={email}
          required
          maxLength={254}
          autoComplete="email"
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>
      <label className={cwFieldLabelClass}>
        Guest phone
        <input
          className={cwInputClass}
          value={phone}
          required
          maxLength={20}
          autoComplete="tel"
          placeholder="+14155550123"
          onChange={(event) => setPhone(event.target.value)}
        />
      </label>
      <label className={cwFieldLabelClass}>
        Phone country code
        <input
          className={cwInputClass}
          value={country}
          required
          minLength={2}
          maxLength={2}
          placeholder="US"
          onChange={(event) => setCountry(event.target.value.toUpperCase())}
        />
      </label>
      <label className={cwFieldLabelClass}>
        Special request (optional)
        <textarea
          className={cwTextareaClass}
          rows={2}
          maxLength={75}
          value={specialRequest}
          onChange={(event) => setSpecialRequest(event.target.value)}
        />
      </label>

      <label className="cw-approval-check gap-2.5 p-3 leading-relaxed flex items-start rounded-lg border border-border bg-surface-raised text-[12px] text-foreground">
        <input
          className="mt-0.5"
          type="checkbox"
          checked={termsAccepted}
          required
          onChange={(event) => setTermsAccepted(event.target.checked)}
        />
        <span>
          I have read and accept the{" "}
          <a
            className="text-primary underline"
            href="https://www.opentable.com/c/legal/terms-and-conditions/"
            target="_blank"
            rel="noopener noreferrer"
          >
            OpenTable Terms of Use
          </a>{" "}
          for this reservation.
        </span>
      </label>
      <label className="cw-approval-check gap-2.5 p-3 leading-relaxed flex items-start rounded-lg border border-border bg-surface-raised text-[12px] text-foreground">
        <input
          className="mt-0.5"
          type="checkbox"
          checked={contactSharing}
          required
          onChange={(event) => setContactSharing(event.target.checked)}
        />
        I authorize Shuddho to send the guest name, email and phone entered
        above to OpenTable for this reservation and its confirmation.
      </label>

      <Button
        className={cwPrimaryCompactClass}
        type="submit"
        disabled={busy || !termsAccepted || !contactSharing}
      >
        {busy
          ? "Checking exact availability…"
          : "Check availability & create review"}
      </Button>
      <p className={cwFineprintClass}>
        TX-06 excludes credit-card, deposit, hold, prepayment and experience
        inventory. If the provider requires payment, Shuddho will not escalate
        into a payment flow.
      </p>
    </form>
  );
}
