"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminLevelsApi } from "@/lib/api";
import { toast } from "sonner";
import { Plus, Eye, EyeOff, Trash2, Edit, AlertTriangle } from "lucide-react";

interface LevelFormData {
    title: string;
    description: string;
    difficulty: string;
    order_index: number;
    initial_fen: string;
    target_objective: string;
    ai_level: number;
    time_limit: number | null;
    is_published: number;
}

interface Level extends LevelFormData {
    id: string;
}

export default function LevelsPage() {
    const [filter, setFilter] = useState<"all" | "published" | "unpublished">("all");
    const [showForm, setShowForm] = useState(false);
    const [editingLevel, setEditingLevel] = useState<Level | null>(null);
    const queryClient = useQueryClient();

    const { data: levels, isLoading } = useQuery({
        queryKey: ["admin-levels", filter],
        queryFn: () =>
            adminLevelsApi.getLevels(
                filter === "all" ? {} : { published: filter === "published" }
            ),
    });

    const createMutation = useMutation({
        mutationFn: adminLevelsApi.createLevel,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin-levels"] });
            toast.success("Level created");
            setShowForm(false);
        },
        onError: () => toast.error("Failed to create level"),
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<LevelFormData> }) =>
            adminLevelsApi.updateLevel(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin-levels"] });
            toast.success("Level updated");
            setEditingLevel(null);
        },
        onError: () => toast.error("Failed to update level"),
    });

    const deleteMutation = useMutation({
        mutationFn: adminLevelsApi.deleteLevel,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin-levels"] });
            toast.success("Level deleted");
        },
        onError: () => toast.error("Failed to delete level"),
    });

    const handleDelete = (id: string, title: string) => {
        if (confirm(`Delete level "${title}"? This cannot be undone.`)) {
            deleteMutation.mutate(id);
        }
    };

    const togglePublish = (level: Level) => {
        updateMutation.mutate({
            id: level.id,
            data: { is_published: level.is_published ? 0 : 1 },
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="font-display text-3xl font-bold">Campaign Levels</h1>
                    <p className="mt-2 text-muted-foreground">Manage campaign levels</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90"
                >
                    <Plus className="h-4 w-4" />
                    Create Level
                </button>
            </div>

            {/* This table writes to the campaign_levels table. Gameplay
                currently reads level definitions from a separate, static
                list in the backend (src/campaign/levels.ts), so changes
                made here do not yet reach players - see backend
                docs/ROADMAP.md for wiring this up. Left visible rather than
                blocking the page so admins can still stage level content
                ahead of that work. */}
            <div className="flex items-start gap-3 rounded-lg border border-gold/40 bg-gold/10 p-4 text-sm">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <p>
                    <span className="font-medium text-gold-foreground">Not live yet:</span>{" "}
                    <span className="text-muted-foreground">
                        levels created or edited here are not yet read by the game client - gameplay
                        still uses a fixed list on the backend. Treat this as staging until that&apos;s wired up.
                    </span>
                </p>
            </div>

            {/* Filter */}
            <div className="flex gap-2">
                <FilterButton active={filter === "all"} onClick={() => setFilter("all")} label="All Levels" />
                <FilterButton
                    active={filter === "published"}
                    onClick={() => setFilter("published")}
                    label="Published"
                />
                <FilterButton
                    active={filter === "unpublished"}
                    onClick={() => setFilter("unpublished")}
                    label="Unpublished"
                />
            </div>

            {/* Levels Grid */}
            {isLoading ? (
                <div className="py-12 text-center text-muted-foreground">Loading levels...</div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {levels?.levels?.map((level: Level) => (
                        <div key={level.id} className="space-y-3 rounded-lg border p-4">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="font-semibold">{level.title}</div>
                                    <div className="font-mono text-sm tabular-nums text-muted-foreground">
                                        Order: {level.order_index}
                                    </div>
                                </div>
                                <span
                                    className={`rounded px-2 py-1 text-xs font-medium ${level.is_published
                                            ? "bg-signal/10 text-signal"
                                            : "bg-secondary text-muted-foreground"
                                        }`}
                                >
                                    {level.is_published ? "Published" : "Draft"}
                                </span>
                            </div>
                            <div className="line-clamp-2 text-sm text-muted-foreground">{level.description}</div>
                            <div className="flex gap-2 text-xs">
                                <span className="rounded bg-secondary px-2 py-1 capitalize text-secondary-foreground">
                                    {level.difficulty}
                                </span>
                                <span className="rounded bg-gold/15 px-2 py-1 font-mono tabular-nums text-gold">
                                    AI {level.ai_level}
                                </span>
                            </div>
                            <div className="flex gap-2 border-t pt-2">
                                <button
                                    onClick={() => setEditingLevel(level)}
                                    className="flex flex-1 items-center justify-center gap-1 rounded border px-2 py-1 hover:bg-secondary"
                                    title="Edit"
                                >
                                    <Edit className="h-3 w-3" />
                                    Edit
                                </button>
                                <button
                                    onClick={() => togglePublish(level)}
                                    className="flex flex-1 items-center justify-center gap-1 rounded border px-2 py-1 hover:bg-secondary"
                                    title={level.is_published ? "Unpublish" : "Publish"}
                                >
                                    {level.is_published ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                    {level.is_published ? "Hide" : "Show"}
                                </button>
                                <button
                                    onClick={() => handleDelete(level.id, level.title)}
                                    className="rounded border px-2 py-1 text-destructive hover:bg-destructive/10"
                                    title="Delete"
                                >
                                    <Trash2 className="h-3 w-3" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Create/Edit Form Modal */}
            {(showForm || editingLevel) && (
                <LevelFormModal
                    level={editingLevel}
                    onClose={() => {
                        setShowForm(false);
                        setEditingLevel(null);
                    }}
                    onSubmit={(data) => {
                        if (editingLevel) {
                            updateMutation.mutate({ id: editingLevel.id, data });
                        } else {
                            createMutation.mutate(data);
                        }
                    }}
                />
            )}
        </div>
    );
}

function FilterButton({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
    return (
        <button
            onClick={onClick}
            className={`rounded-lg border px-4 py-2 transition-colors ${active
                    ? "bg-primary text-primary-foreground"
                    : "bg-card hover:bg-secondary"
                }`}
        >
            {label}
        </button>
    );
}

function LevelFormModal({
    level,
    onClose,
    onSubmit,
}: {
    level: Level | null;
    onClose: () => void;
    onSubmit: (data: LevelFormData) => void;
}) {
    const [formData, setFormData] = useState<LevelFormData>({
        title: level?.title || "",
        description: level?.description || "",
        difficulty: level?.difficulty || "beginner",
        order_index: level?.order_index || 1,
        initial_fen: level?.initial_fen || "",
        target_objective: level?.target_objective || "",
        ai_level: level?.ai_level || 1200,
        time_limit: level?.time_limit || null,
        is_published: level?.is_published || 0,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-card">
                <form onSubmit={handleSubmit} className="space-y-4 p-6">
                    <h2 className="font-display text-2xl font-bold">{level ? "Edit Level" : "Create Level"}</h2>
                    <div className="grid gap-4">
                        <input
                            required
                            placeholder="Title"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                        <textarea
                            required
                            placeholder="Description"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="h-20 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <select
                                value={formData.difficulty}
                                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                                className="rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring"
                            >
                                <option value="beginner">Beginner</option>
                                <option value="intermediate">Intermediate</option>
                                <option value="advanced">Advanced</option>
                                <option value="expert">Expert</option>
                            </select>
                            <input
                                type="number"
                                required
                                placeholder="Order Index"
                                value={formData.order_index}
                                onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) })}
                                className="rounded-lg border px-3 py-2 font-mono focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                        </div>
                        <input
                            required
                            placeholder="Initial FEN position"
                            value={formData.initial_fen}
                            onChange={(e) => setFormData({ ...formData, initial_fen: e.target.value })}
                            className="w-full rounded-lg border px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                        <input
                            required
                            placeholder="Target objective (e.g., Checkmate in 3)"
                            value={formData.target_objective}
                            onChange={(e) => setFormData({ ...formData, target_objective: e.target.value })}
                            className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                        <input
                            type="number"
                            required
                            placeholder="AI Level (ELO)"
                            value={formData.ai_level}
                            onChange={(e) => setFormData({ ...formData, ai_level: parseInt(e.target.value) })}
                            className="w-full rounded-lg border px-3 py-2 font-mono focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={formData.is_published === 1}
                                onChange={(e) =>
                                    setFormData({ ...formData, is_published: e.target.checked ? 1 : 0 })
                                }
                            />
                            <span>Publish level</span>
                        </label>
                    </div>
                    <div className="flex gap-2 pt-4">
                        <button
                            type="submit"
                            className="flex-1 rounded-lg bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90"
                        >
                            {level ? "Update" : "Create"}
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg border px-4 py-2 hover:bg-secondary"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
