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
    status: string;
    students_count: number;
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
    submissions: Array<{
        id: number;
        student_id: number;
        submitted_at: string;
    }>;
}

interface Stats {
    total_courses: number;
    total_students: number;
    total_assignments: number;
    pending_submissions: number;
}

interface Props {
    courses: Course[];
    recentAssignments: Assignment[];
    stats: Stats;
    [key: string]: unknown;
}

export default function TeacherDashboard({ courses, recentAssignments, stats }: Props) {
    return (
        <AppShell>
            <div className="p-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        👩‍🏫 Teacher Dashboard
                    </h1>
                    <p className="text-gray-600">Manage your courses and track student progress.</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Total Courses</CardDescription>
                            <CardTitle className="text-2xl flex items-center">
                                📚 {stats.total_courses}
                            </CardTitle>
                        </CardHeader>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Total Students</CardDescription>
                            <CardTitle className="text-2xl flex items-center">
                                👨‍🎓 {stats.total_students}
                            </CardTitle>
                        </CardHeader>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Assignments</CardDescription>
                            <CardTitle className="text-2xl flex items-center">
                                📝 {stats.total_assignments}
                            </CardTitle>
                        </CardHeader>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Pending Grading</CardDescription>
                            <CardTitle className="text-2xl flex items-center text-orange-600">
                                ⏳ {stats.pending_submissions}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* My Courses */}
                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <div className="flex justify-between items-center">
                                    <div>
                                        <CardTitle className="flex items-center">
                                            📖 My Courses
                                        </CardTitle>
                                        <CardDescription>
                                            Your courses and student enrollment
                                        </CardDescription>
                                    </div>
                                    <Link href="/courses/create">
                                        <Button>
                                            ➕ Create Course
                                        </Button>
                                    </Link>
                                </div>
                            </CardHeader>
                            <CardContent>
                                {courses.length === 0 ? (
                                    <div className="text-center py-8">
                                        <p className="text-gray-500 mb-4">No courses created yet</p>
                                        <Link href="/courses/create">
                                            <Button>Create Your First Course</Button>
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {courses.map((course) => (
                                            <div key={course.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div>
                                                        <div className="flex items-center space-x-2">
                                                            <h3 className="font-semibold">{course.name}</h3>
                                                            <span className={`px-2 py-1 rounded-full text-xs ${
                                                                course.status === 'active' 
                                                                    ? 'bg-green-100 text-green-800' 
                                                                    : 'bg-gray-100 text-gray-800'
                                                            }`}>
                                                                {course.status}
                                                            </span>
                                                        </div>
                                                        <p className="text-sm text-gray-600">{course.code}</p>
                                                    </div>
                                                    <Link href={`/courses/${course.id}`}>
                                                        <Button size="sm" variant="outline">
                                                            Manage
                                                        </Button>
                                                    </Link>
                                                </div>
                                                <div className="flex space-x-4 text-sm text-gray-500">
                                                    <span>👨‍🎓 {course.students_count} students</span>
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
                        {/* Recent Assignments */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center">
                                    📋 Recent Assignments
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {recentAssignments.length === 0 ? (
                                    <p className="text-gray-500 text-sm">No assignments created yet</p>
                                ) : (
                                    <div className="space-y-3">
                                        {recentAssignments.map((assignment) => (
                                            <div key={assignment.id} className="border-l-4 border-blue-400 pl-3">
                                                <h4 className="font-medium text-sm">{assignment.title}</h4>
                                                <p className="text-xs text-gray-500">
                                                    {assignment.course.name}
                                                </p>
                                                <p className="text-xs text-blue-600">
                                                    Due: {new Date(assignment.due_date).toLocaleDateString()}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {assignment.submissions.length} submissions
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Quick Actions */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center">
                                    ⚡ Quick Actions
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    <Link href="/courses/create" className="block">
                                        <Button variant="outline" className="w-full justify-start">
                                            ➕ Create New Course
                                        </Button>
                                    </Link>
                                    <Link href="/courses" className="block">
                                        <Button variant="outline" className="w-full justify-start">
                                            📚 View All Courses
                                        </Button>
                                    </Link>
                                    <Button variant="outline" className="w-full justify-start">
                                        📊 View Analytics
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}