'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

// Re-using the logic for auto-assignment when a bus is added or a registrant is rejected/cancelled
export async function processWaitingList(destinationId: number) {
    const waitingGroups = await prisma.registrant.findMany({
        where: {
            status: "Disetujui - Menunggu Armada",
            parentId: null, // Head of family
            destination: { id: destinationId } // Requires relation or use tujuan string
        } as any,
        orderBy: { createdAt: 'asc' }
    });

    // ... (rest of logic similar to what I put in armada.ts)
}
