import { motion } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import type {
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";
import type { SerializedError } from "@reduxjs/toolkit";
import { memo } from "react";

interface AlertProps {
  error: FetchBaseQueryError | SerializedError;
}

const Alert = ({ error }: AlertProps) => {
  let message = "Something went wrong.";

  if ("status" in error) {
    if (typeof error.data === "string") {
      message = error.data;
    } else if (
      error.data &&
      typeof error.data === "object" &&
      "message" in error.data
    ) {
      message = String(error.data.message);
    }
  } else if (error.message) {
    message = error.message;
  }

  return (
    <div className="activityBoxStyle border font-Outfit bgMutedCss flex items-center justify-center">
      <motion.p
        animate={{
          scale: [0.9, 1, 0.9],
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity,
          repeatDelay: 1,
        }}
        className="text-red-500 text-lg border w-[70%] p-5 bg-red-500/10 text-center border-red-500 rounded-sm"
      >
        <FontAwesomeIcon icon={faCircleExclamation} className="mr-2" />
        {message}
      </motion.p>
    </div>
  );
};

export default memo(Alert);