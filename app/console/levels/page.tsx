"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminLevelsApi } from "@/lib/api";
import { toast } from "sonner";
import { Plus, Eye, EyeOff, Trash2, Edit } from "lucide-react";

export default function LevelsPage() {
    const [filter, setFilter] = useState<"all" | "published" | "unpublished">("all");
    const [showForm, setShowForm] = useState(false);
    const [editingLevel, setEditingLevel] = useState<any>(null);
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
        mutationFn: ({ id, data }: { id: string; data: any }) =>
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

    const togglePublish = (level: any) => {
        updateMutation.mutate({
            id: level.id,
            data: { is_published: level.is_published ? 0 : 1 },
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Campaign Levels</h1>
                    <p className="text-muted-foreground mt-2">Manage campaign levels</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90"
                >
                    <Plus className="h-4 w-4" />
                    Create Level
                </button>
            </div>

            {/* Filter */}
            <div className="flex gap-2">
                <FilterButton
                    active={filter === "all"}
                    onClick={() => setFilter("all")}
                    label="All Levels"
                />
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
                <div className="text-center py-12">Loading levels...</div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {levels?.levels?.map((level: any) => (
                        <div key={level.id} className="rounded-lg border p-4 space-y-3">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="font-semibold">{level.title}</div>
                                    <div className="text-sm text-muted-foreground">
                                        Order: {level.order_index}
                                    </div>
                                </div>
                                <span
                                    className={`px-2 py-1 rounded text-xs ${level.is_published
                                            ? "bg-green-100 text-green-800"
                                            : "bg-gray-100 text-gray-800"
                                        }`}
                                >
                                    {level.is_published ? "Published" : "Draft"}
                                </span>
                            </div>
                            <div className="text-sm text-muted-foreground line-clamp-2">
                                {level.description}
                            </div>
                            <div className="flex gap-2 text-xs">
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">
                                    {level.difficulty}
                                </span>
                                <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded">
                                    AI: {level.ai_level}
                                </span>
                            </div>
                            <div className="flex gap-2 pt-2 border-t">
                                <button
                                    onClick={() => setEditingLevel(level)}
                                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1 border rounded hover:bg-gray-50"
                                    title="Edit"
                                >
                                    <Edit className="h-3 w-3" />
                                    Edit
                                </button>
                                <button
                                    onClick={() => togglePublish(level)}
                                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1 border rounded hover:bg-gray-50"
                                    title={level.is_published ? "Unpublish" : "Publish"}
                                >
                                    {level.is_published ? (
                                        <EyeOff className="h-3 w-3" />
                                    ) : (
                                        <Eye className="h-3 w-3" />
                                    )}
                                    {level.is_published ? "Hide" : "Show"}
                                </button>
                                <button
                                    onClick={() => handleDelete(level.id, level.title)}
                                    className="px-2 py-1 border rounded hover:bg-red-50 text-red-600"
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

function FilterButton({
    active,
    onClick,
    label,
}: {
    active: boolean;
    onClick: () => void;
    label: string;
}) {
    return (
        <button
            onClick={onClick}
            className={`px-4 py-2 rounded-lg border ${active
                    ? "bg-primary text-primary-foreground"
                    : "bg-white hover:bg-gray-50"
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
    level: any;
    onClose: () => void;
    onSubmit: (data: any) => void;
}) {
    const [formData, setFormData] = useState({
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
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <h2 className="text-2xl font-bold">
                        {level ? "Edit Level" : "Create Level"}
                    </h2>
                    <div className="grid gap-4">
                        <input
                            required
                            placeholder="Title"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full px-3 py-2 border rounded-lg"
                        />
                        <textarea
                            required
                            placeholder="Description"
                            value={formData.description}
                            onChange={(e) =>
                                setFormData({ ...formData, description: e.target.value })
                            }
                            className="w-full px-3 py-2 border rounded-lg h-20"
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <select
                                value={formData.difficulty}
                                onChange={(e) =>
                                    setFormData({ ...formData, difficulty: e.target.value })
                                }
                                className="px-3 py-2 border rounded-lg"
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
                                onChange={(e) =>
                                    setFormData({ ...formData, order_index: parseInt(e.target.value) })
                                }
                                className="px-3 py-2 border rounded-lg"
                            />
                        </div>
                        <input
                            required
                            placeholder="Initial FEN position"
                            value={formData.initial_fen}
                            onChange={(e) =>
                                setFormData({ ...formData, initial_fen: e.target.value })
                            }
                            className="w-full px-3 py-2 border rounded-lg"
                        />
                        <input
                            required
                            placeholder="Target objective (e.g., Checkmate in 3)"
                            value={formData.target_objective}
                            onChange={(e) =>
                                setFormData({ ...formData, target_objective: e.target.value })
                            }
                            className="w-full px-3 py-2 border rounded-lg"
                        />
                        <input
                            type="number"
                            required
                            placeholder="AI Level (ELO)"
                            value={formData.ai_level}
                            onChange={(e) =>
                                setFormData({ ...formData, ai_level: parseInt(e.target.value) })
                            }
                            className="w-full px-3 py-2 border rounded-lg"
                        />
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={formData.is_published === 1}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        is_published: e.target.checked ? 1 : 0,
                                    })
                                }
                            />
                            <span>Publish level</span>
                        </label>
                    </div>
                    <div className="flex gap-2 pt-4">
                        <button
                            type="submit"
                            className="flex-1 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90"
                        >
                            {level ? "Update" : "Create"}
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
