import { Link, useParams } from "react-router-dom";
import type { Permit } from "../../types.ts";
import data from "../../data/data.json";
import PermitDetails from "../PermitPage/PermitDetails.tsx";

export default function PermitDetailPage() {
  const { id } = useParams();

  const permit = (data.permits as Permit[]).find(
    (p) => p.id === id
  );

  if (!permit) {
    return (
      <div className="p-8 text-center">
        <p className="text-on-surface-variant">
          Permit not found.
        </p>
        <Link
          to="/permits"
          className="mt-2 inline-block text-primary font-semibold underline"
        >
          Back to Permits
        </Link>
      </div>
    );
  }

  return <PermitDetails permit={permit} />;
}