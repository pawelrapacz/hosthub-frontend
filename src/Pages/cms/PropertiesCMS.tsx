import { useEffect, useState } from "react";

import type { Property } from '@/Types/property';
import PropertyCard from '@/Components/PropertyCard';
import NavButton from "@/Components/Atoms/NavButton";

type PropertyDto = Property;

type FormState = {
  name: string;
  description: string;
  equipment: string;
  cleaningChecklist: string;
  basePrice: string;
  address: string;
  maxGuests: string;
  roomCount: string;
  minNights: string;
  maxNights: string;
  active: boolean;
};

const emptyForm: FormState = {
  name: "",
  description: "",
  equipment: "",
  cleaningChecklist: "",
  basePrice: "",
  address: "",
  maxGuests: "",
  roomCount: "",
  minNights: "",
  maxNights: "",
  active: true,
};

function toForm(p: PropertyDto): FormState {
  return {
    name: p.name ?? "",
    description: p.description ?? "",
    equipment: p.equipment ?? "",
    cleaningChecklist: p.cleaningChecklist ?? "",
    basePrice: p.basePrice != null ? String(p.basePrice) : "",
    address: p.address ?? "",
    maxGuests: p.maxGuests != null ? String(p.maxGuests) : "",
    roomCount: p.roomCount != null ? String(p.roomCount) : "",
    minNights: p.minNights != null ? String(p.minNights) : "",
    maxNights: p.maxNights != null ? String(p.maxNights) : "",
    active: p.active ?? true,
  };
}

// Walidacja 1:1 z backendowym PropertyRequest
function validate(f: FormState) {
  const errors: Record<string, string> = {};
  const isBlank = (v: string) => !v.trim();
  const max255 = (v: string) => v.length > 255;
  const positiveInt = (v: string) => {
    if (v === "") return false;
    const n = Number(v);
    return Number.isInteger(n) && n > 0;
  };

  if (isBlank(f.name)) errors.name = "Nazwa jest wymagana.";
  else if (max255(f.name)) errors.name = "Maksymalnie 255 znaków.";

  if (isBlank(f.description)) errors.description = "Opis jest wymagany.";
  else if (max255(f.description)) errors.description = "Maksymalnie 255 znaków.";

  if (max255(f.equipment)) errors.equipment = "Maksymalnie 255 znaków.";
  if (max255(f.cleaningChecklist)) errors.cleaningChecklist = "Maksymalnie 255 znaków.";

  if (isBlank(f.address)) errors.address = "Adres jest wymagany.";
  else if (max255(f.address)) errors.address = "Maksymalnie 255 znaków.";

  // basePrice: @NotNull @Positive @Digits(integer=8, fraction=2)
  if (isBlank(f.basePrice)) errors.basePrice = "Cena jest wymagana.";
  else if (!/^\d{1,8}(\.\d{1,2})?$/.test(f.basePrice.trim())) errors.basePrice = "Podaj liczbę dodatnią, max 8 cyfr całkowitych i 2 po przecinku.";
  else if (Number(f.basePrice) <= 0) errors.basePrice = "Cena musi być dodatnia.";

  if (isBlank(f.maxGuests)) errors.maxGuests = "Maks. liczba gości jest wymagana.";
  else if (!positiveInt(f.maxGuests)) errors.maxGuests = "Podaj liczbę całkowitą dodatnią.";

  if (f.roomCount !== "" && !positiveInt(f.roomCount)) errors.roomCount = "Podaj liczbę całkowitą dodatnią.";

  if (isBlank(f.minNights)) errors.minNights = "Min. liczba nocy jest wymagana.";
  else if (!positiveInt(f.minNights)) errors.minNights = "Podaj liczbę całkowitą dodatnią.";

  if (f.maxNights !== "" && !positiveInt(f.maxNights)) errors.maxNights = "Podaj liczbę całkowitą dodatnią.";

  // @AssertTrue maxNights >= minNights
  if (
    f.minNights !== "" &&
    f.maxNights !== "" &&
    positiveInt(f.minNights) &&
    positiveInt(f.maxNights) &&
    Number(f.maxNights) < Number(f.minNights)
  ) {
    errors.maxNights = "Maks. liczba nocy nie może być mniejsza niż min. liczba nocy.";
  }

  return errors;
}

function inputClass(hasError: boolean) {
  return `w-full rounded-btn border bg-surface px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent/40 ${
    hasError ? "border-red-500" : "border-border"
  }`;
}

export default function PropertiesCMS() {
  const [properties, setProperties] = useState<PropertyDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    setLoadError("");
    try {
      const res = await fetch("/api/properties");
      if (!res.ok) throw new Error(`Błąd pobierania: ${res.status}`);
      setProperties(await res.json());
    } catch {
      setLoadError("Nie udało się pobrać posiadłości.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const set = (key: keyof FormState, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const startAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
    setSubmitError("");
    setShowForm(true);
  };

  const startEdit = (p: PropertyDto) => {
    setEditingId(p.id);
    setForm(toForm(p));
    setErrors({});
    setSubmitError("");
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Na pewno usunąć tę posiadłość?")) return;
    try {
      const res = await fetch(`/api/properties/${id}`, { method: "DELETE" });
      if (!res.ok && res.status !== 204) throw new Error();
      setProperties((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("Nie udało się usunąć posiadłości.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      equipment: form.equipment.trim() || null,
      cleaningChecklist: form.cleaningChecklist.trim() || null,
      basePrice: Number(form.basePrice),
      address: form.address.trim(),
      maxGuests: Number(form.maxGuests),
      roomCount: form.roomCount === "" ? null : Number(form.roomCount),
      minNights: Number(form.minNights),
      maxNights: form.maxNights === "" ? null : Number(form.maxNights),
      active: form.active,
    };

    setSaving(true);
    setSubmitError("");
    try {
      const url = editingId ? `/api/properties/${editingId}` : "/api/properties";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        if (res.status === 404) throw new Error("Posiadłość nie znaleziona (404).");
        const text = await res.text();
        throw new Error(text || `Błąd zapisu: ${res.status}`);
      }
      await load();
      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
    } catch (err: any) {
      setSubmitError(err.message || "Nie udało się zapisać posiadłości.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text font-sans">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <NavButton href={"/"}>Strona główna</NavButton>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight">
              Host<span className="text-accent">Hub</span>
              <span className="ml-3 text-xl font-semibold text-muted">/ Posiadłości</span>
            </h1>
            <p className="mt-1 text-sm text-muted">Centralne zarządzanie wynajmem krótkoterminowym.</p>
          </div>
          <button
            onClick={startAdd}
            className="rounded-btn bg-accent px-4 py-2 text-sm font-semibold text-black cursor-pointer hover:opacity-80"
          >
            + Dodaj posiadłość
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="mt-6 rounded-card border border-border bg-surface p-5 shadow-sm">
            <h2 className="font-display text-lg font-bold">
              {editingId ? `Edytuj posiadłość #${editingId}` : "Nowa posiadłość"}
            </h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium">Nazwa *</label>
                <input className={inputClass(!!errors.name)} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="TEST2" />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Adres *</label>
                <input className={inputClass(!!errors.address)} value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="ul. Floriańska 12, Kraków" />
                {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium">Opis *</label>
                <textarea className={inputClass(!!errors.description)} rows={2} value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Nowoczesny apartament w centrum..." />
                {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Wyposażenie</label>
                <textarea className={inputClass(!!errors.equipment)} rows={2} value={form.equipment} onChange={(e) => set("equipment", e.target.value)} placeholder="Wi-Fi, klimatyzacja, telewizor..." />
                {errors.equipment && <p className="mt-1 text-xs text-red-600">{errors.equipment}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Lista kontrolna sprzątania</label>
                <textarea className={inputClass(!!errors.cleaningChecklist)} rows={2} value={form.cleaningChecklist} onChange={(e) => set("cleaningChecklist", e.target.value)} placeholder="Umyć naczynia, wyrzucić śmieci..." />
                {errors.cleaningChecklist && <p className="mt-1 text-xs text-red-600">{errors.cleaningChecklist}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Cena bazowa za noc (PLN) *</label>
                <input type="number" step="0.01" min="0" className={inputClass(!!errors.basePrice)} value={form.basePrice} onChange={(e) => set("basePrice", e.target.value)} placeholder="280.00" />
                {errors.basePrice && <p className="mt-1 text-xs text-red-600">{errors.basePrice}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Maks. gości *</label>
                <input type="number" min="1" className={inputClass(!!errors.maxGuests)} value={form.maxGuests} onChange={(e) => set("maxGuests", e.target.value)} placeholder="4" />
                {errors.maxGuests && <p className="mt-1 text-xs text-red-600">{errors.maxGuests}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Liczba pokoi</label>
                <input type="number" min="1" className={inputClass(!!errors.roomCount)} value={form.roomCount} onChange={(e) => set("roomCount", e.target.value)} placeholder="2" />
                {errors.roomCount && <p className="mt-1 text-xs text-red-600">{errors.roomCount}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Min. nocy *</label>
                <input type="number" min="1" className={inputClass(!!errors.minNights)} value={form.minNights} onChange={(e) => set("minNights", e.target.value)} placeholder="2" />
                {errors.minNights && <p className="mt-1 text-xs text-red-600">{errors.minNights}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Maks. nocy</label>
                <input type="number" min="1" className={inputClass(!!errors.maxNights)} value={form.maxNights} onChange={(e) => set("maxNights", e.target.value)} placeholder="30" />
                {errors.maxNights && <p className="mt-1 text-xs text-red-600">{errors.maxNights}</p>}
              </div>
              <label className="flex items-center gap-2 text-sm font-medium">
                <input type="checkbox" checked={form.active} onChange={(e) => set("active", e.target.checked)} className="h-4 w-4 accent-[#E76F51]" />
                Aktywna w ofercie
              </label>
            </div>

            {submitError && <p className="mt-4 text-sm text-red-600">{submitError}</p>}

            <div className="mt-5 flex gap-2">
              <button type="submit" disabled={saving} className="rounded-btn bg-accent px-4 py-2 text-sm font-semibold text-black cursor-pointer disabled:opacity-50">
                {saving ? "Zapisywanie..." : editingId ? "Zapisz zmiany" : "Dodaj"}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="rounded-btn border border-border bg-surface px-4 py-2 text-sm">
                Anuluj
              </button>
            </div>
          </form>
        )}

        <div className="mt-8">
          {loading && <p className="text-sm text-muted">Ładowanie...</p>}
          {loadError && <p className="text-sm text-red-600">{loadError}</p>}
          {!loading && !loadError && properties.length === 0 && (
            <div className="rounded-card border border-border bg-surface p-8 text-center text-sm text-muted">
              Brak posiadłości. Kliknij „Dodaj posiadłość”, żeby dodać pierwszą.
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            {properties.sort((p1, p2)=>p1.id<p2.id? -1:1).map((p) => (
              <PropertyCard
                key={p.id}
                property={p}
                onEdit={startEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
