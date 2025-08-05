import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface Props {
    stats: {
        total_students: number;
        total_teachers: number;
        total_classes: number;
        unassigned_students: number;
    };
    activeAcademicYear: {
        id: number;
        name: string;
        start_date: string;
        end_date: string;
    } | null;
    recentStudents: Array<{
        id: number;
        name: string;
        nis: string;
        grade_level: number;
        current_class?: {
            name: string;
        } | null;
    }>;
    recentClasses: Array<{
        id: number;
        name: string;
        grade_level: number;
        max_capacity: number;
        homeroom_teacher?: {
            name: string;
        } | null;
    }>;
    [key: string]: unknown;
}

export default function Home({ stats, activeAcademicYear, recentStudents, recentClasses }: Props) {
    return (
        <AppShell>
            <Head title="🏫 Class Mapping Dashboard" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">🏫 Class Mapping System</h1>
                        <p className="text-muted-foreground">
                            Manage elementary school classes, students, and teachers
                            {activeAcademicYear && (
                                <span className="ml-2 font-medium">• Academic Year: {activeAcademicYear.name}</span>
                            )}
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Link href="/class-mapping">
                            <Button>
                                🎯 Start Class Mapping
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">👨‍🎓 Total Students</CardTitle>
                            <span className="text-2xl">👨‍🎓</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_students}</div>
                            <p className="text-xs text-muted-foreground">
                                Active students across all grades
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">👩‍🏫 Total Teachers</CardTitle>
                            <span className="text-2xl">👩‍🏫</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_teachers}</div>
                            <p className="text-xs text-muted-foreground">
                                Active teaching staff
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">🏛️ Total Classes</CardTitle>
                            <span className="text-2xl">🏛️</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_classes}</div>
                            <p className="text-xs text-muted-foreground">
                                Classes for current academic year
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">⚠️ Unassigned</CardTitle>
                            <span className="text-2xl">⚠️</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.unassigned_students}</div>
                            <p className="text-xs text-muted-foreground">
                                Students without class assignment
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Actions */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Link href="/students">
                        <Card className="cursor-pointer transition-colors hover:bg-muted/50">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    👨‍🎓 Students
                                </CardTitle>
                                <CardDescription>
                                    Manage student records and information
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </Link>

                    <Link href="/teachers">
                        <Card className="cursor-pointer transition-colors hover:bg-muted/50">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    👩‍🏫 Teachers
                                </CardTitle>
                                <CardDescription>
                                    Manage teacher profiles and assignments
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </Link>

                    <Link href="/classes">
                        <Card className="cursor-pointer transition-colors hover:bg-muted/50">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    🏛️ Classes
                                </CardTitle>
                                <CardDescription>
                                    Create and manage class structures
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </Link>

                    <Link href="/class-mapping">
                        <Card className="cursor-pointer transition-colors hover:bg-muted/50">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    🎯 Class Mapping
                                </CardTitle>
                                <CardDescription>
                                    Assign students to classes
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </Link>
                </div>

                {/* Recent Activity */}
                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>📚 Recent Students</CardTitle>
                            <CardDescription>
                                Recently added or updated student records
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {recentStudents.length > 0 ? (
                                recentStudents.map((student) => (
                                    <div key={student.id} className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">{student.name}</p>
                                            <p className="text-sm text-muted-foreground">
                                                Grade {student.grade_level} • NIS: {student.nis}
                                            </p>
                                        </div>
                                        <div className="text-sm">
                                            {student.current_class?.name ? (
                                                <span className="rounded bg-green-100 px-2 py-1 text-green-800">
                                                    {student.current_class.name}
                                                </span>
                                            ) : (
                                                <span className="rounded bg-yellow-100 px-2 py-1 text-yellow-800">
                                                    Unassigned
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-muted-foreground">No students found</p>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>🏛️ Recent Classes</CardTitle>
                            <CardDescription>
                                Recently created or updated classes
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {recentClasses.length > 0 ? (
                                recentClasses.map((cls) => (
                                    <div key={cls.id} className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">{cls.name}</p>
                                            <p className="text-sm text-muted-foreground">
                                                Grade {cls.grade_level} • Max: {cls.max_capacity} students
                                            </p>
                                        </div>
                                        <div className="text-sm text-muted-foreground">
                                            {cls.homeroom_teacher?.name || 'No teacher assigned'}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-muted-foreground">No classes found</p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* No Academic Year Warning */}
                {!activeAcademicYear && (
                    <Card className="border-yellow-200 bg-yellow-50">
                        <CardHeader>
                            <CardTitle className="text-yellow-800">⚠️ No Active Academic Year</CardTitle>
                            <CardDescription className="text-yellow-700">
                                Please create and activate an academic year to start using the class mapping system.
                            </CardDescription>
                        </CardHeader>
                    </Card>
                )}
            </div>
        </AppShell>
    );
}