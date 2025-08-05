import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface SchoolClass {
    id: number;
    name: string;
    grade_level: number;
    max_capacity: number;
    student_count: number;
    homeroom_teacher?: {
        name: string;
    } | null;
    academic_year: {
        name: string;
    };
}

interface Props {
    classes: {
        data: SchoolClass[];
        links: unknown[];
        meta: {
            total: number;
        };
    };
    academicYears: Array<{
        id: number;
        name: string;
    }>;
    filters: {
        academic_year?: number;
        grade?: number;
    };
    [key: string]: unknown;
}

export default function ClassesIndex({ classes }: Props) {
    const getOccupancyColor = (current: number, max: number) => {
        const percentage = (current / max) * 100;
        if (percentage >= 100) return 'bg-red-100 text-red-800';
        if (percentage >= 90) return 'bg-yellow-100 text-yellow-800';
        if (percentage >= 70) return 'bg-blue-100 text-blue-800';
        return 'bg-green-100 text-green-800';
    };

    const getCapacityBarColor = (current: number, max: number) => {
        const percentage = (current / max) * 100;
        if (percentage >= 100) return 'bg-red-500';
        if (percentage >= 90) return 'bg-yellow-500';
        if (percentage >= 70) return 'bg-blue-500';
        return 'bg-green-500';
    };

    return (
        <AppShell>
            <Head title="🏛️ Classes" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">🏛️ Classes</h1>
                        <p className="text-muted-foreground">
                            Create and manage class structures
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Link href="/classes/create">
                            <Button>
                                ➕ Add Class
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-2xl font-bold">{classes.meta.total}</div>
                            <p className="text-xs text-muted-foreground">Total Classes</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-2xl font-bold">
                                {classes.data.reduce((sum, cls) => sum + cls.student_count, 0)}
                            </div>
                            <p className="text-xs text-muted-foreground">Total Students</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-2xl font-bold">
                                {classes.data.reduce((sum, cls) => sum + cls.max_capacity, 0)}
                            </div>
                            <p className="text-xs text-muted-foreground">Total Capacity</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-2xl font-bold">
                                {classes.data.filter(cls => cls.homeroom_teacher).length}
                            </div>
                            <p className="text-xs text-muted-foreground">With Homeroom Teachers</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Classes by Grade */}
                {[1, 2, 3, 4, 5, 6].map((grade) => {
                    const gradeClasses = classes.data.filter(cls => cls.grade_level === grade);
                    
                    if (gradeClasses.length === 0) return null;
                    
                    return (
                        <div key={grade} className="space-y-4">
                            <h2 className="text-xl font-semibold">📚 Grade {grade}</h2>
                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                {gradeClasses.map((schoolClass) => (
                                    <Card key={schoolClass.id} className="hover:shadow-md transition-shadow">
                                        <CardHeader className="pb-3">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <CardTitle className="text-lg">{schoolClass.name}</CardTitle>
                                                    <CardDescription>
                                                        Grade {schoolClass.grade_level} • {schoolClass.academic_year.name}
                                                    </CardDescription>
                                                </div>
                                                <Badge className={getOccupancyColor(schoolClass.student_count, schoolClass.max_capacity)}>
                                                    {schoolClass.student_count}/{schoolClass.max_capacity}
                                                </Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="space-y-3">
                                            {/* Capacity bar */}
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-muted-foreground">Capacity</span>
                                                    <span>{Math.round((schoolClass.student_count / schoolClass.max_capacity) * 100)}%</span>
                                                </div>
                                                <div className="w-full bg-gray-200 rounded-full h-2">
                                                    <div
                                                        className={`h-2 rounded-full transition-all ${getCapacityBarColor(
                                                            schoolClass.student_count,
                                                            schoolClass.max_capacity
                                                        )}`}
                                                        style={{
                                                            width: `${Math.min(
                                                                (schoolClass.student_count / schoolClass.max_capacity) * 100,
                                                                100
                                                            )}%`,
                                                        }}
                                                    ></div>
                                                </div>
                                            </div>

                                            <div className="flex justify-between text-sm">
                                                <span className="text-muted-foreground">Homeroom Teacher:</span>
                                                <span className="truncate ml-2">
                                                    {schoolClass.homeroom_teacher?.name || (
                                                        <span className="text-yellow-600">Not assigned</span>
                                                    )}
                                                </span>
                                            </div>

                                            <div className="flex gap-2 pt-2">
                                                <Link href={`/classes/${schoolClass.id}`}>
                                                    <Button size="sm" variant="outline" className="flex-1">
                                                        👁️ View
                                                    </Button>
                                                </Link>
                                                <Link href={`/classes/${schoolClass.id}/edit`}>
                                                    <Button size="sm" variant="outline" className="flex-1">
                                                        ✏️ Edit
                                                    </Button>
                                                </Link>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    );
                })}

                {classes.data.length === 0 && (
                    <Card>
                        <CardContent className="pt-6 text-center">
                            <div className="text-6xl mb-4">🏛️</div>
                            <h3 className="text-lg font-semibold mb-2">No Classes Found</h3>
                            <p className="text-muted-foreground mb-4">
                                Get started by creating your first class for students.
                            </p>
                            <Link href="/classes/create">
                                <Button>
                                    ➕ Create First Class
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppShell>
    );
}