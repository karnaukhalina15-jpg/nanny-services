import { useState } from "react";
import type { Nanny } from "../../types";
import { useAuth } from "../../hooks/useAuth";
import { useFavorites } from "../../hooks/useFavorites";
import Modal from "../Modal/Modal";
import AppointmentForm from "../AppointmentForm/AppointmentForm";
import styles from "./NannyCard.module.css";

interface NannyCardProps {
  nanny: Nanny;
}

const NannyCard = ({ nanny }: NannyCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);

  const { user } = useAuth();
  const { favorites, toggleFavorite } = useFavorites();

  const isFavorite = favorites.includes(nanny.id);

  const birthDate = new Date(nanny.birthday);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  const birthdayNotReached =
    today.getMonth() < birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() < birthDate.getDate());

  if (birthdayNotReached) {
    age--;
  }

  const handleFavoriteClick = async () => {
    if (!user) {
      alert("This feature is available only for authorized users.");
      return;
    }

    try {
      await toggleFavorite(nanny.id);
    } catch (error) {
      console.error("Error updating favorites:", error);
      alert("Could not update favorites. Please try again.");
    }
  };

  const handleReadMore = () => {
    setIsExpanded(true);
  };

  return (
    <article className={styles.card}>
      <div className={styles.avatar}>
        <img
          className={styles.avatarImage}
          src={nanny.avatar_url}
          alt={nanny.name}
        />
        <span className={styles.onlineIndicator} aria-hidden="true" />
      </div>

      <div className={styles.content}>
        <header className={styles.topInfo}>
          <div className={styles.titleInfo}>
            <span className={styles.category}>Nanny</span>
            <h2 className={styles.name}>{nanny.name}</h2>
          </div>

          <ul className={styles.detailsInfo}>
            <li className={styles.infoGroup}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="#11101C"
                aria-hidden="true"
              >
                <use href="/symbol-defs.svg#icon-map-pin" />
              </svg>
              <span>{nanny.location}</span>
            </li>

            <li className={styles.infoGroup}>
              <span className={styles.star} aria-hidden="true">
                ★
              </span>
              <span>
                <span className={styles.infoLabel}>Rating:</span>
                {"\u00A0"}
                {nanny.rating}
              </span>
            </li>

            <li className={styles.infoLabel}>
              <span>Price / 1 hour:</span>
              {"\u00A0"}
              <span className={styles.priceHighlight}>
                {nanny.price_per_hour}$
              </span>
            </li>
          </ul>

          <button
            type="button"
            className={styles.favoriteButton}
            onClick={handleFavoriteClick}
            aria-label={
              isFavorite ? "Remove from favorites" : "Add to favorites"
            }
            aria-pressed={isFavorite}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 26 26"
              fill={isFavorite ? "#103931" : "none"}
              stroke={isFavorite ? "#103931" : "#11101C"}
              aria-hidden="true"
            >
              <use href="/symbol-defs.svg#icon-heart" />
            </svg>
          </button>
        </header>

        <ul className={styles.details}>
          <li className={styles.detail}>
            <span className={styles.detailLabel}>Age:</span>
            {"\u00A0"}
            <span className={styles.detailValue}>{age}</span>
          </li>

          <li className={styles.detail}>
            <span className={styles.detailLabel}>Experience:</span>
            {"\u00A0"}
            {nanny.experience}
          </li>

          <li className={styles.detail}>
            <span className={styles.detailLabel}>Kids Age:</span>
            {"\u00A0"}
            {nanny.kids_age}
          </li>

          <li className={styles.detail}>
            <span className={styles.detailLabel}>Characters:</span>
            {"\u00A0"}
            {nanny.characters?.join(", ") ?? ""}
          </li>

          <li className={styles.detail}>
            <span className={styles.detailLabel}>Education:</span>
            {"\u00A0"}
            {nanny.education}
          </li>
        </ul>

        <p className={styles.info}>{nanny.about}</p>

        {!isExpanded && (
          <button
            type="button"
            className={styles.readMore}
            onClick={handleReadMore}
          >
            Read more
          </button>
        )}

        {isExpanded && (
          <section
            className={styles.expandedContent}
            aria-label="Reviews and appointment"
          >
            <ul className={styles.reviews}>
              {nanny.reviews?.map((review, index) => (
                <li
                  className={styles.review}
                  key={`${review.reviewer}-${index}`}
                >
                  <div className={styles.reviewUser}>
                    <div className={styles.reviewAvatar}>
                      {review.reviewer.charAt(0)}
                    </div>

                    <div className={styles.reviewUserInfo}>
                      <span className={styles.reviewerName}>
                        {review.reviewer}
                      </span>

                      <div className={styles.reviewRating}>
                        <span className={styles.reviewStar} aria-hidden="true">
                          ★
                        </span>
                        <span>{review.rating.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>

                  <p className={styles.reviewComment}>{review.comment}</p>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={styles.appointmentButton}
              onClick={() => setIsAppointmentOpen(true)}
            >
              Make an appointment
            </button>
          </section>
        )}
      </div>

      {isAppointmentOpen && (
        <Modal onClose={() => setIsAppointmentOpen(false)}>
          <AppointmentForm
            nanny={nanny}
            onSuccess={() => setIsAppointmentOpen(false)}
          />
        </Modal>
      )}
    </article>
  );
};

export default NannyCard;
