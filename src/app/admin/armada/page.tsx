import QuotaManager from '@/app/admin/components/QuotaManager';
import ArmadaManager from '@/app/admin/components/ArmadaManager';
import { getArmadasAdmin } from '@/actions/armada';
import { getEventsAdmin } from '@/actions/quota';

export default async function ArmadaPage() {
    const armadas = await getArmadasAdmin();
    const events = await getEventsAdmin();

    return (
        <div className="p-4 md:p-8">
            <ArmadaManager initialArmadas={armadas} events={events} />
        </div>
    );
}
