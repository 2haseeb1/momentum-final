"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"; // Assuming you use ShadCN's Select
import { Button } from "@/components/ui/button";

export const HabitControls = () => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const handleSortChange = (value: string) => {
        const params = new URLSearchParams(searchParams);
        params.set("sort", value);
        router.replace(`${pathname}?${params.toString()}`);
    };

    const handleFilterChange = (value: string | null) => {
        const params = new URLSearchParams(searchParams);
        if (value) {
            params.set("filter", value);
        } else {
            params.delete("filter"); // Remove filter to show all
        }
        router.replace(`${pathname}?${params.toString()}`);
    };

    const currentSort = searchParams.get("sort") || "newest";
    const currentFilter = searchParams.get("filter");

    return (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            {/* Filter Buttons */}
            <div className="flex items-center gap-2">
                <Button
                    variant={!currentFilter ? "secondary" : "ghost"}
                    onClick={() => handleFilterChange(null)}
                >
                    All
                </Button>
                <Button
                    variant={currentFilter === "completed" ? "secondary" : "ghost"}
                    onClick={() => handleFilterChange("completed")}
                >
                    Completed
                </Button>
                <Button
                    variant={currentFilter === "incomplete" ? "secondary" : "ghost"}
                    onClick={() => handleFilterChange("incomplete")}
                >
                    Incomplete
                </Button>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
                <label htmlFor="sort" className="text-gray-400 text-sm">Sort by:</label>
                <Select onValueChange={handleSortChange} defaultValue={currentSort}>
                    <SelectTrigger className="w-[180px] bg-gray-800 border-gray-600">
                        <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 text-white border-gray-600">
                        <SelectItem value="newest">Newest</SelectItem>
                        <SelectItem value="oldest">Oldest</SelectItem>
                        <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                        <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
};