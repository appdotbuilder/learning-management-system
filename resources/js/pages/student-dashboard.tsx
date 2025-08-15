import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';

interface Course {
    id: number;
    name: string;
    description: string;
    code: string;
    teacher: {
        name: string;
    };
    lessons_count: number;
    assignments_count: number;
    quizzes_count: number;
}

interface Assignment {
    id: number;
    title: string;
    due_date: string;
    course: {
        name: string;
        code: string;
    };
}

interface Grade {
    id: number;
    points: number;
    graded_at: string;
    assignment: {
        title: string;
        max_points: number;
        course: {
            name: string;
        };
    };
}

interface Stats {
    enrolled_courses: number;
    pending_assignments: number;
    completed_assignments: number;
    average_grade: number;
}

interface Props {
    courses: Course[];
    upcomingAssignments: Assignment[];
    recentGrades: Grade[];
    stats: Stats;
    [key: string]: unknown;
}

export default function StudentDashboard({ courses, upcomingAssignments, recentGrades, stats }: Props) {
    return (
        <AppShell>
            <div className="p-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        👨‍🎓 Student Dashboard
                    </h1>
                    <p className="text-gray-600">Welcome back! Here's your learning overview.</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Enrolled Courses</CardDescription>
                            <CardTitle className="text-2xl flex items-center">
                                📚 {stats.enrolled_courses}
                            </CardTitle>
                        </CardHeader>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Pending Assignments</CardDescription>
                            <CardTitle className="text-2xl flex items-center">
                                ⏰ {stats.pending_assignments}
                            </CardTitle>
                        </CardHeader>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Completed</CardDescription>
                            <CardTitle className="text-2xl flex items-center">
                                ✅ {stats.completed_assignments}
                            </CardTitle>
                        </CardHeader>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Average Grade</CardDescription>
                            <CardTitle className="text-2xl flex items-center">
                                📊 {Math.round(stats.average_grade)}%
                            </CardTitle>
                        </CardHeader>
                    </Card>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* My Courses */}
                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    📖 My Courses
                                </CardTitle>
                                <CardDescription>
                                    Your enrolled courses and progress
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                {courses.length === 0 ? (
                                    <div className="text-center py-8">
                                        <p className="text-gray-500 mb-4">No courses enrolled yet</p>
                                        <Link href="/courses">
                                            <Button>Browse Courses</Button>
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {courses.map((course) => (
                                            <div key={course.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div>
                                                        <h3 className="font-semibold">{course.name}</h3>
                                                        <p className="text-sm text-gray-600">
                                                            {course.code} • {course.teacher.name}
                                                        </p>
                                                    </div>
                                                    <Link href={`/courses/${course.id}`}>
                                                        <Button size="sm" variant="outline">
                                                            View Course
                                                        </Button>
                                                    </Link>
                                                </div>
                                                <div className="flex space-x-4 text-sm text-gray-500">
                                                    <span>📄 {course.lessons_count} lessons</span>
                                                    <span>📝 {course.assignments_count} assignments</span>
                                                    <span>🧩 {course.quizzes_count} quizzes</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Upcoming Assignments */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center">
                                    🎯 Upcoming Assignments
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {upcomingAssignments.length === 0 ? (
                                    <p className="text-gray-500 text-sm">No upcoming assignments</p>
                                ) : (
                                    <div className="space-y-3">
                                        {upcomingAssignments.map((assignment) => (
                                            <div key={assignment.id} className="border-l-4 border-orange-400 pl-3">
                                                <h4 className="font-medium text-sm">{assignment.title}</h4>
                                                <p className="text-xs text-gray-500">
                                                    {assignment.course.name}
                                                </p>
                                                <p className="text-xs text-orange-600">
                                                    Due: {new Date(assignment.due_date).toLocaleDateString()}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Recent Grades */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center">
                                    🏆 Recent Grades
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {recentGrades.length === 0 ? (
                                    <p className="text-gray-500 text-sm">No recent grades</p>
                                ) : (
                                    <div className="space-y-3">
                                        {recentGrades.map((grade) => (
                                            <div key={grade.id} className="border-l-4 border-green-400 pl-3">
                                                <h4 className="font-medium text-sm">{grade.assignment.title}</h4>
                                                <p className="text-xs text-gray-500">
                                                    {grade.assignment.course.name}
                                                </p>
                                                <p className="text-xs font-semibold text-green-600">
                                                    {grade.points}/{grade.assignment.max_points} 
                                                    ({Math.round((grade.points / grade.assignment.max_points) * 100)}%)
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}