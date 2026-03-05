"use client";

import { WarehouseFormValues } from "@/lib/validations/warehouse-schema";
import { create } from "zustand";

type Mode = "create" | "edit";

interface WarehouseEditPayload {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
}

interface WarehouseSheetState {
  open: boolean;
  mode: Mode;
  editingId?: string;
  defaultValues: Partial<WarehouseFormValues>;
  openCreate: () => void;
  openEdit: (payload: WarehouseEditPayload) => void;
  close: () => void;
}

export const useWarehouseSheet = create<WarehouseSheetState>((set) => ({
  open: false,
  mode: "create",
  editingId: undefined,
  defaultValues: { name: "", slug: "", imageUrl: "" },
  openCreate: () =>
    set({
      open: true,
      mode: "create",
      editingId: undefined,
      defaultValues: { name: "", slug: "", imageUrl: "" },
    }),
  openEdit: ({ id, name, slug, imageUrl }) =>
    set({
      open: true,
      mode: "edit",
      editingId: id,
      defaultValues: { name, slug, imageUrl },
    }),
  close: () => set({ open: false }),
}));
