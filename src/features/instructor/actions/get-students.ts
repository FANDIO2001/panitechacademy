'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, requireAuth, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour récupérer les étudiants de l'instructeur
 */
export async function getInstructorStudentsAction(): Promise<
  ServerActionResult<{ students: any[] }>
> {
  return handleServerAction(async () => {
    const { userId } = await requireAuth()

    // Vérifier que l'utilisateur est instructeur
    const user = await db.user.findUnique({
      where: { id: userId },
    })

    if (!user || user.isInstructor !== 1) {
      throw new Error('Accès non autorisé')
    }

    // Récupérer les cours de l'instructeur
    const courses = await db.course.findMany({
      where: { userId },
      select: { id: true },
    })

    const courseIds = courses.map((c) => c.id)

    // Récupérer les inscriptions avec les étudiants
    const enrollments = await db.enrol.findMany({
      where: {
        courseId: { in: courseIds },
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            image: true,
          },
        },
        course: {
          select: {
            id: true,
            title: true,
          },
        },
      },
      orderBy: {
        dateAdded: 'desc',
      },
    })

    // Grouper par étudiant
    const studentMap = new Map()
    enrollments.forEach((enrollment) => {
      const studentId = enrollment.userId
      if (!studentMap.has(studentId)) {
        studentMap.set(studentId, {
          ...enrollment.user,
          courses: [],
        })
      }
      studentMap.get(studentId).courses.push({
        courseId: enrollment.courseId,
        title: enrollment.course.title,
        enrollmentDate: enrollment.dateAdded,
      })
    })

    const students = Array.from(studentMap.values())

    return successResult({ students })
  })
}
