import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import type { Nanny } from "../../types";
import {
  appointmentSchema,
  type AppointmentFormData,
} from "../../schemas/appointmentSchema";
import styles from "./AppointmentForm.module.css";

interface AppointmentFormProps {
  nanny: Nanny;
  onSuccess: () => void;
}

const AppointmentForm = ({ nanny, onSuccess }: AppointmentFormProps) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormData>({
    resolver: yupResolver(appointmentSchema),
    defaultValues: {
      address: "",
      phone: "",
      childAge: undefined,
      meetingTime: "",
      email: "",
      parentName: "",
      comment: "",
    },
  });

  const [isTimeOpen, setIsTimeOpen] = useState(false);

  const timeOptions = ["09:00", "09:30", "10:00", "10:30"];
  const selectedTime = watch("meetingTime");

  const onSubmit = async (data: AppointmentFormData) => {
    try {
      console.log("Appointment data:", data);
      alert("Your appointment request has been submitted!");
      onSuccess();
    } catch (error) {
      console.error("Appointment error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={styles.heading}>
        <h2>Make an appointment with a babysitter</h2>
        <p>
          Arranging a meeting with a caregiver for your child is the first step
          to creating a safe and comfortable environment. Fill out the form
          below so we can match you with the perfect care partner.
        </p>
      </div>

      <div className={styles.nannyInfo}>
        <img src={nanny.avatar_url} alt={nanny.name} />
        <div>
          <span>Your nanny</span>
          <p>{nanny.name}</p>
        </div>
      </div>

      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="address">Address</label>
          <input
            id="address"
            {...register("address")}
            placeholder="Address"
            autoComplete="street-address"
            aria-invalid={!!errors.address}
            aria-describedby={errors.address ? "address-error" : undefined}
          />
          {errors.address && (
            <span id="address-error" role="alert">
              {errors.address.message}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="phone">Phone number</label>
          <input
            id="phone"
            {...register("phone")}
            type="tel"
            placeholder="+380"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <span id="phone-error" role="alert">
              {errors.phone.message}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="childAge">Child's age</label>
          <input
            id="childAge"
            type="number"
            min="1"
            max="18"
            step="1"
            {...register("childAge", {
              valueAsNumber: true,
            })}
            placeholder="Child's age"
            aria-invalid={!!errors.childAge}
            aria-describedby={errors.childAge ? "childAge-error" : undefined}
          />
          {errors.childAge && (
            <span id="childAge-error" role="alert">
              {errors.childAge.message}
            </span>
          )}
        </div>

        <div className={`${styles.field} ${styles.timeField}`}>
          <label htmlFor="meetingTime">Meeting time</label>

          <div className={styles.timeInputWrapper}>
            <input
              id="meetingTime"
              {...register("meetingTime")}
              className={styles.timeInput}
              placeholder="00:00"
              readOnly
              onClick={() => setIsTimeOpen((prev) => !prev)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setIsTimeOpen(false);
                }
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setIsTimeOpen((prev) => !prev);
                }
              }}
              aria-invalid={!!errors.meetingTime}
              aria-describedby={
                errors.meetingTime ? "meetingTime-error" : undefined
              }
              aria-haspopup="listbox"
              aria-expanded={isTimeOpen}
              aria-controls="meeting-time-options"
            />

            <svg
              className={styles.timeIcon}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          </div>

          {isTimeOpen && (
            <div
              className={styles.timeDropdown}
              id="meeting-time-options"
              role="listbox"
              aria-label="Meeting time"
            >
              <p className={styles.timeTitle}>Meeting time</p>

              {timeOptions.map((time) => (
                <button
                  key={time}
                  type="button"
                  role="option"
                  aria-selected={selectedTime === time}
                  className={`${styles.timeOption} ${
                    selectedTime === time ? styles.activeTimeOption : ""
                  }`}
                  onClick={() => {
                    setValue("meetingTime", time, {
                      shouldValidate: true,
                      shouldDirty: true,
                    });
                    setIsTimeOpen(false);
                  }}
                >
                  {time}
                </button>
              ))}
            </div>
          )}

          {errors.meetingTime && (
            <span id="meetingTime-error" role="alert">
              {errors.meetingTime.message}
            </span>
          )}
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            {...register("email")}
            type="email"
            placeholder="Email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <span id="email-error" role="alert">
              {errors.email.message}
            </span>
          )}
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label htmlFor="parentName">Father's or mother's name</label>
          <input
            id="parentName"
            {...register("parentName")}
            placeholder="Father's or mother's name"
            autoComplete="name"
            aria-invalid={!!errors.parentName}
            aria-describedby={
              errors.parentName ? "parentName-error" : undefined
            }
          />
          {errors.parentName && (
            <span id="parentName-error" role="alert">
              {errors.parentName.message}
            </span>
          )}
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label htmlFor="comment">Comment</label>
          <textarea
            id="comment"
            {...register("comment")}
            placeholder="Comment"
            aria-invalid={!!errors.comment}
            aria-describedby={errors.comment ? "comment-error" : undefined}
          />
          {errors.comment && (
            <span id="comment-error" role="alert">
              {errors.comment.message}
            </span>
          )}
        </div>
      </div>

      <button
        className={styles.submitButton}
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Send"}
      </button>
    </form>
  );
};

export default AppointmentForm;
