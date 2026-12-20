"use client";

import { useState } from "react";
import { deletePostAction } from "@/app/admin/actions";

export default function DeletePostButton({ id }: { id: number }) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="rounded px-2 py-1 text-xs text-slate-500 hover:bg-red-50 hover:text-red-600"
      >
        删除
      </button>
    );
  }

  return (
    <span className="inline-flex items-center gap-1">
      <form action={deletePostAction.bind(null, id)}>
        <button
          type="submit"
          className="rounded bg-red-600 px-2 py-1 text-xs text-white hover:bg-red-700"
        >
          确认删除
        </button>
      </form>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="rounded px-2 py-1 text-xs text-slate-500 hover:bg-slate-100"
      >
        取消
      </button>
    </span>
  );
}
