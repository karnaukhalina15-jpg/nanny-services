import { useState } from "react";
import type { Nanny } from "../../types";
import styles from "./NannyCard.module.css";

interface NannyCardProps {
  nanny: Nanny;
}

const NannyCard = ({ nanny }: NannyCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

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

  return (
    <article className={styles.card}>
      <div className={styles.avatarWrapper}>
        <img
          src={nanny.avatar_url}
          alt={nanny.name}
          className={styles.avatar}
        />
        <span className={styles.onlineIndicator}></span>
      </div>

      <div className={styles.content}>
        <div className={styles.topInfo}>
          <span className={styles.category}>Nanny</span>

          <div className={styles.detailsInfo}>
            <div className={styles.infoGroup}>
              <span>📍</span>
              <span>{nanny.location}</span>
            </div>

            <div className={styles.infoGroup}>
              <span className={styles.star}>★</span>
              <span>Rating: {nanny.rating}</span>
            </div>

            <span>
              Price / 1 hour:{" "}
              <span className={styles.priceHighlight}>
                {nanny.price_per_hour}$
              </span>
            </span>
          </div>
        </div>

        <h2 className={styles.name}>{nanny.name}</h2>

        <p className={styles.info}>Age: {age}</p>
        <p className={styles.info}>Experience: {nanny.experience}</p>
        <p className={styles.info}>Kids Age: {nanny.kids_age}</p>

        <p className={styles.info}>
          Characters: {nanny.characters?.join(", ") ?? ""}
        </p>

        <p className={styles.info}>Education: {nanny.education}</p>

        <p className={styles.info}>{nanny.about}</p>

        {isExpanded && (
          <div>
            <h3>Reviews</h3>

            {nanny.reviews?.map((review, index) => (
              <div key={`${review.reviewer}-${index}`}>
                <p>{review.reviewer}</p>
                <p>Rating: {review.rating}</p>
                <p>{review.comment}</p>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          className={styles.readMore}
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          {isExpanded ? "Read less" : "Read more"}
        </button>

        <button type="button" className={styles.appointmentButton}>
          Make an appointment
        </button>
      </div>
    </article>
  );
};

export default NannyCard;
