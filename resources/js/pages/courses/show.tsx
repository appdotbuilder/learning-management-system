import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link, router } from '@inertiajs/react';

interface Teacher {
    id: number;
    name: string;
    email: string;
}

interface Lesson {
    id: number;
    title: string;
    content: string;
    order: number;
}

interface Assignment {
    id: number;
    title: string;
    description: string;
    due_date: string;
    max_points: number;
}

interface Quiz {
    id: number;
    title: string;
    description: string;
    time_limit: number | null;
    max_points: number;
}

interface Course {
    id: number;
    name: string;
    description: string;
    code: string;
    status: string;
    teacher: Teacher;
    lessons: Lesson[];
    assignments: Assignment[];
    quizzes: Quiz[];
    students_count: number;
    lessons_count: number;
    assignments_count: number;
    quizzes_count: number;
}

interface Props {
    course: Course;
    [key: string]: unknown;
}

export default function ShowCourse({ course }: Props) {
    const user = (window as { Laravel?: { user?: { role: string; id: number } } }).Laravel?.user;
    const isTeacher = user?.role === 'teacher' && course.teacher.id === user.id;

    const handleEnroll = () => {
        router.post(`/courses/${course.id}/enrollments`, {}, {
            preserveState: true,
            preserveScroll: true
        });
    };

    return (
        <AppShell>
            <div className="p-6">
                {/* Course Header */}
                <div className="mb-8">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                📚 {course.name}
                            </h1>
                            <div className="flex items-center space-x-4 text-gray-600">
                                <span>Code: {course.code}</span>
                                <span>👨‍🏫 {course.teacher.name}</span>
                                <span className={`px-2 py-1 rounded-full text-sm ${
                                    course.status === 'active' 
                                        ? 'bg-green-100 text-green-800' 
                                        : 'bg-gray-100 text-gray-800'
                                }`}>
                                    {course.status}
                                </span>
                            </div>
                        </div>
                        <div className="flex space-x-4">
                            {!isTeacher && (
                                <Button onClick={handleEnroll}>
                                    🎓 Enroll Now
                                </Button>
                            )}
                            {isTeacher && (
                                <>
                                    <Link href={`/courses/${course.id}/edit`}>
                                        <Button variant="outline">
                                            ✏️ Edit Course
                                        </Button>
                                    </Link>
                                    <Button>
                                        ➕ Add Content
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Course Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Students</CardDescription>
                            <CardTitle className="text-2xl">
                                👨‍🎓 {course.students_count}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Lessons</CardDescription>
                            <CardTitle className="text-2xl">
                                📄 {course.lessons_count}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Assignments</CardDescription>
                            <CardTitle className="text-2xl">
                                📝 {course.assignments_count}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Quizzes</CardDescription>
                            <CardTitle className="text-2xl">
                                🧩 {course.quizzes_count}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                </div>

                {/* Course Description */}
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle>About This Course</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-700 whitespace-pre-line">{course.description}</p>
                    </CardContent>
                </Card>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Lessons */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                📖 Lessons
                            </CardTitle>
                            <CardDescription>
                                Course materials and content
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {course.lessons.length === 0 ? (
                                <p className="text-gray-500 text-center py-4">
                                    No lessons available yet
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    {course.lessons.map((lesson, index) => (
                                        <div key={lesson.id} className="flex items-center space-x-3 p-3 border rounded hover:bg-gray-50">
                                            <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-800 text-sm rounded-full flex items-center justify-center">
                                                {index + 1}
                                            </span>
                                            <div className="flex-1">
                                                <h4 className="font-medium">{lesson.title}</h4>
                                            </div>
                                            <Button size="sm" variant="ghost">
                                                👁️
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Assignments */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                📝 Assignments
                            </CardTitle>
                            <CardDescription>
                                Tasks and submissions
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {course.assignments.length === 0 ? (
                                <p className="text-gray-500 text-center py-4">
                                    No assignments available yet
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    {course.assignments.map((assignment) => (
                                        <div key={assignment.id} className="border rounded p-3 hover:bg-gray-50">
                                            <h4 className="font-medium mb-1">{assignment.title}</h4>
                                            <p className="text-sm text-gray-600 mb-2">
                                                Due: {new Date(assignment.due_date).toLocaleDateString()}
                                            </p>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-500">
                                                    {assignment.max_points} points
                                                </span>
                                                <Button size="sm" variant="outline">
                                                    View
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Quizzes */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                🧩 Quizzes
                            </CardTitle>
                            <CardDescription>
                                Tests and assessments
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {course.quizzes.length === 0 ? (
                                <p className="text-gray-500 text-center py-4">
                                    No quizzes available yet
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    {course.quizzes.map((quiz) => (
                                        <div key={quiz.id} className="border rounded p-3 hover:bg-gray-50">
                                            <h4 className="font-medium mb-1">{quiz.title}</h4>
                                            <div className="flex justify-between items-center">
                                                <div className="text-sm text-gray-500">
                                                    <span>{quiz.max_points} points</span>
                                                    {quiz.time_limit && (
                                                        <span> • {quiz.time_limit} min</span>
                                                    )}
                                                </div>
                                                <Button size="sm" variant="outline">
                                                    Take Quiz
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppShell>
    );
}