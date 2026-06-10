import {
  Building2,
  Briefcase,
  BadgeCheck,
  Users,
} from "lucide-react";

import { useOutletContext } from "react-router-dom";

export default function EmployeeDashboard() {
  const { employee } = useOutletContext();

  return (
    <div className="glass rounded-[24px] p-6">
      <h2 className="text-2xl font-bold mb-6">
        Employee Overview
      </h2>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="flex items-center gap-4">
          <Building2 className="text-orange-500" />

          <div>
            <p className="text-zinc-500 text-sm">
              Department
            </p>

            <h3 className="font-semibold">
              {employee?.department}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Briefcase className="text-orange-500" />

          <div>
            <p className="text-zinc-500 text-sm">
              Designation
            </p>

            <h3 className="font-semibold">
              {employee?.designation}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Users className="text-orange-500" />

          <div>
            <p className="text-zinc-500 text-sm">
              Employment
            </p>

            <h3 className="font-semibold">
              {employee?.employmentType}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <BadgeCheck className="text-orange-500" />

          <div>
            <p className="text-zinc-500 text-sm">
              Status
            </p>

            <h3 className="font-semibold">
              {employee?.status}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}