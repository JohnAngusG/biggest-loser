import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { useState } from "react";
import RecordForm from "./RecordForm";

export default function RecordModal() {
  let [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="stats shadow w-full hover:shadow-lg transition-shadow cursor-pointer"
      >
        <div className="stat" data-theme="light">
          <div className="stat-title">Entry</div>
          <div className="stat-value text-lg">Record Progress</div>
          <div className="stat-desc">Enter weight information</div>
        </div>
      </button>
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50"
      >
        <div className="container mx-auto fixed inset-0 flex w-screen items-center justify-center p-4">
          <DialogPanel className=" max-w-lg space-y-4 borderp-12">
            <RecordForm />
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
