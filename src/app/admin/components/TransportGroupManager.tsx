'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Trash2, BusFront, Ship, ChevronDown, ChevronUp, Search, Filter, Edit2, Download, Printer } from 'lucide-react';
import { getTransportGroups, createTransportGroup, updateTransportGroup, deleteTransportGroup, createBus, updateBus, deleteBus } from '@/actions/route';
import ConfirmModal from './ConfirmModal';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function TransportGroupManager() {
    const [groups, setGroups] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [showBusModal, setShowBusModal] = useState<number | null>(null); // groupId
    const [expandedGroup, setExpandedGroup] = useState<number | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [deletingBusId, setDeletingBusId] = useState<number | null>(null);

    // Filter & Search state
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('ALL'); // ALL, BUS, SHIP

    // Edit state
    const [editingGroup, setEditingGroup] = useState<any | null>(null);
    const [editingBus, setEditingBus] = useState<any | null>(null);

    const loadGroups = async () => {
        setIsLoading(true);
        const data = await getTransportGroups();
        setGroups(data);
        setIsLoading(false);
    };

    useEffect(() => {
        loadGroups();
    }, []);

    const handleCreate = async (formData: FormData) => {
        const name = formData.get('name') as string;
        const type = formData.get('type') as string;

        let res;
        if (editingGroup) {
            res = await updateTransportGroup(editingGroup.id, { name, type });
        } else {
            res = await createTransportGroup({ name, type });
        }

        if (res.success) {
            setShowModal(false);
            setEditingGroup(null);
            loadGroups();
        } else {
            alert(res.message);
        }
    };

    const handleDelete = async () => {
        if (!deletingId) return;
        const res = await deleteTransportGroup(deletingId);
        if (res.success) {
            setDeletingId(null);
            loadGroups();
        } else {
            alert(res.message);
        }
    };

    const handleAddBus = async (formData: FormData) => {
        if (!showBusModal && !editingBus) return;
        const nopol = (formData.get('nopol') as string)?.trim().toUpperCase();
        const seats = Number(formData.get('seats'));
        const groupId = showBusModal || editingBus.transportGroupId;

        if (!nopol) {
            alert('Nomor Plat / Identitas wajib diisi.');
            return;
        }

        let res;
        if (editingBus) {
            res = await updateBus(editingBus.id, { name: nopol, nopol, seats, transportGroupId: groupId });
        } else {
            res = await createBus({ name: nopol, nopol, seats, transportGroupId: groupId });
        }

        if (res.success) {
            setShowBusModal(null);
            setEditingBus(null);
            loadGroups();
        } else {
            alert(res.message || 'Terjadi kesalahan.');
        }
    };

    const handleDeleteBus = async () => {
        if (!deletingBusId) return;
        const res = await deleteBus(deletingBusId);
        if (res.success) {
            setDeletingBusId(null);
            loadGroups();
        } else {
            alert(res.message);
        }
    };

    const filteredGroups = useMemo(() => {
        const normalizedSearch = searchTerm.toLowerCase().trim();
        const searchWithoutSpaces = normalizedSearch.replace(/\s+/g, '');

        if (!normalizedSearch && typeFilter === 'ALL') return groups;

        return groups.map(group => {
            // Check type filter first
            if (typeFilter !== 'ALL' && group.type !== typeFilter) return null;

            if (!normalizedSearch) return group;

            // Check group name
            const groupName = group.name.toLowerCase();
            const groupNameNoSpaces = groupName.replace(/\s+/g, '');
            const groupMatches = groupName.includes(normalizedSearch) || groupNameNoSpaces.includes(searchWithoutSpaces);

            // Filter individual units (buses)
            const buses = group.buses || [];
            const matchingBuses = buses.filter((bus: any) => {
                const busName = (bus.name || '').toLowerCase();
                const busNopol = (bus.nopol || '').toLowerCase();
                const busNameNoSpaces = busName.replace(/\s+/g, '');
                const busNopolNoSpaces = busNopol.replace(/\s+/g, '');

                return busName.includes(normalizedSearch) ||
                    busNopol.includes(normalizedSearch) ||
                    busNameNoSpaces.includes(searchWithoutSpaces) ||
                    busNopolNoSpaces.includes(searchWithoutSpaces);
            });

            // If group matches, show all. If not, showing only matching buses.
            if (groupMatches) return group;

            // If group doesn't match, but has matching buses, return group with filtered buses
            if (matchingBuses.length > 0) {
                return { ...group, buses: matchingBuses };
            }

            return null;
        }).filter(Boolean) as any[];
    }, [groups, searchTerm, typeFilter]);

    // Statistics Calculation
    const stats = useMemo(() => {
        const allGroups = groups;
        const landGroups = allGroups.filter(g => g.type === 'BUS');
        const seaGroups = allGroups.filter(g => g.type === 'SHIP');

        const totalBuses = landGroups.reduce((acc, g) => acc + (g.buses?.length || 0), 0);
        const totalShips = seaGroups.reduce((acc, g) => acc + (g.buses?.length || 0), 0);

        return {
            totalGroups: allGroups.length,
            totalLandGroups: landGroups.length,
            totalSeaGroups: seaGroups.length,
            totalBuses,
            totalShips
        };
    }, [groups]);

    const handleExportPDF = () => {
        const doc = new jsPDF();

        // Title
        doc.setFontSize(18);
        doc.text('Laporan Data Armada & Bus', 14, 20);
        doc.setFontSize(10);
        doc.text(`Dicetak pada: ${new Date().toLocaleString('id-ID')}`, 14, 28);

        // Filter Info
        let filterText = 'Filter: ';
        if (typeFilter !== 'ALL') filterText += `Tipe ${typeFilter === 'BUS' ? 'Darat' : 'Laut'}, `;
        if (searchTerm) filterText += `Pencarian "${searchTerm}"`;
        if (filterText === 'Filter: ') filterText += 'Semua Data';

        doc.text(filterText, 14, 34);

        // Prepare Table Data
        const tableBody: any[] = [];

        filteredGroups.forEach((group: any) => {
            const buses = group.buses || [];
            if (buses.length === 0) {
                tableBody.push([
                    group.name,
                    group.type === 'SHIP' ? 'Laut (Kapal)' : 'Darat (Bus)',
                    '-',
                    '-',
                    '-'
                ]);
            } else {
                buses.forEach((bus: any) => {
                    tableBody.push([
                        group.name,
                        group.type === 'SHIP' ? 'Laut (Kapal)' : 'Darat (Bus)',
                        bus.name, // Usually Bus Name is same as Nopol or descriptive? In UI it shows Name & Nopol separately
                        bus.nopol,
                        bus.seats + ' Kursi'
                    ]);
                });
            }
        });

        autoTable(doc, {
            startY: 40,
            head: [['Nama Armada', 'Tipe', 'Nama Unit', 'Nomor Polisi/ID', 'Kapasitas']],
            body: tableBody,
            theme: 'grid',
            headStyles: { fillColor: [41, 128, 185], textColor: 255 },
            styles: { fontSize: 9, cellPadding: 3 },
            columnStyles: {
                0: { fontStyle: 'bold' },
                1: { cellWidth: 30 },
                4: { cellWidth: 25, halign: 'right' }
            }
        });

        doc.save(`laporan-armada-${new Date().toISOString().split('T')[0]}.pdf`);
    };

    return (
        <div className="space-y-6">
            {/* Statistics Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Armada</div>
                    <div className="text-2xl font-black text-slate-900">{stats.totalGroups}</div>
                    <div className="text-[10px] text-slate-400 mt-1">Perusahaan Otobus/Kapal</div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-1">Armada Darat</div>
                    <div className="text-2xl font-black text-blue-600">{stats.totalLandGroups}</div>
                    <div className="text-[10px] text-slate-400 mt-1">PO Bus Terdaftar</div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="text-xs font-bold text-cyan-500 uppercase tracking-wider mb-1">Armada Laut</div>
                    <div className="text-2xl font-black text-cyan-600">{stats.totalSeaGroups}</div>
                    <div className="text-[10px] text-slate-400 mt-1">Operator Kapal</div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="text-xs font-bold text-indigo-500 uppercase tracking-wider mb-1">Total Bus</div>
                    <div className="text-2xl font-black text-indigo-600 flex items-center gap-2">
                        {stats.totalBuses} <BusFront size={16} className="text-indigo-300" />
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1">Unit Siap Operasi</div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="text-xs font-bold text-teal-500 uppercase tracking-wider mb-1">Total Kapal</div>
                    <div className="text-2xl font-black text-teal-600 flex items-center gap-2">
                        {stats.totalShips} <Ship size={16} className="text-teal-300" />
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1">Unit Siap Operasi</div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Armada & Bus</h3>
                    <p className="text-slate-500 text-xs font-medium">Kelola PO Bus dan unit bus di dalamnya.</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                    {/* Search Bar */}
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Cari armada..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        />
                    </div>

                    {/* Filter Type */}
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <select
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="pl-10 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none cursor-pointer min-w-[120px]"
                        >
                            <option value="ALL">Semua Tipe</option>
                            <option value="BUS">Darat (Bus)</option>
                            <option value="SHIP">Laut (Kapal)</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                    </div>

                    <button
                        onClick={handleExportPDF}
                        className="bg-slate-100 text-slate-600 px-4 py-2.5 rounded-xl font-bold hover:bg-slate-200 transition-all flex items-center gap-2 text-sm whitespace-nowrap"
                        title="Export PDF"
                    >
                        <Printer size={18} />
                        <span className="hidden md:inline">Cetak</span>
                    </button>

                    <button
                        onClick={() => {
                            setEditingGroup(null);
                            setShowModal(true);
                        }}
                        className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-600/10 transition-all flex items-center gap-2 text-sm whitespace-nowrap"
                    >
                        <Plus size={18} />
                        Tambah Armada
                    </button>
                </div>
            </div>

            {isLoading ? (
                <div className="text-center py-12 text-slate-400">Loading...</div>
            ) : filteredGroups.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                    <p className="font-bold text-slate-500">
                        {searchTerm || typeFilter !== 'ALL' ? 'Tidak ada armada yang sesuai kriteria.' : 'Belum ada armada.'}
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredGroups.map(group => {
                        // Auto-expand if searching, otherwise check state
                        const isExpanded = searchTerm ? true : expandedGroup === group.id;

                        const buses = group.buses || [];
                        const unitLabel = group.type === 'SHIP' ? 'Kapal' : 'Bus';
                        const IconComp = group.type === 'SHIP' ? Ship : BusFront;
                        return (
                            <div key={group.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                                {/* Group Header */}
                                <div
                                    className="flex justify-between items-center p-5 cursor-pointer hover:bg-slate-50/50 transition-colors"
                                    onClick={() => setExpandedGroup(isExpanded ? null : group.id)}
                                    role="button"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`p-3 rounded-xl ${group.type === 'SHIP' ? 'bg-cyan-50 text-cyan-600' : 'bg-blue-50 text-blue-600'}`}>
                                            <IconComp size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">{group.name}</h4>
                                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                                {buses.length} {unitLabel}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setEditingGroup(group);
                                                setShowModal(true);
                                            }}
                                            className="p-2 text-slate-300 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                                            title="Edit Armada"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); setDeletingId(group.id); }}
                                            className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                        {isExpanded ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
                                    </div>
                                </div>

                                {/* Expanded: Bus List */}
                                {isExpanded && (
                                    <div className="border-t border-slate-100 bg-slate-50/30">
                                        <div className="px-5 pt-4 pb-2 flex justify-between items-center">
                                            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Daftar {unitLabel}</span>
                                            <button
                                                onClick={() => {
                                                    setEditingBus(null);
                                                    setShowBusModal(group.id);
                                                }}
                                                className="text-xs font-bold bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-1"
                                            >
                                                <Plus size={14} /> Tambah {unitLabel}
                                            </button>
                                        </div>

                                        {buses.length === 0 ? (
                                            <div className="px-5 pb-4 text-xs text-slate-400 italic">Belum ada {unitLabel.toLowerCase()} di armada ini.</div>
                                        ) : (
                                            <table className="w-full text-xs">
                                                <thead>
                                                    <tr className="border-b border-slate-100">
                                                        <th className="px-5 py-2 text-left font-black text-slate-400 uppercase tracking-widest text-[10px]">Nama / Identitas</th>
                                                        <th className="px-5 py-2 text-left font-black text-slate-400 uppercase tracking-widest text-[10px]">
                                                            {group.type === 'SHIP' ? 'Kode Lambung' : 'No. Plat'}
                                                        </th>
                                                        <th className="px-5 py-2 text-left font-black text-slate-400 uppercase tracking-widest text-[10px]">Kursi</th>
                                                        <th className="px-5 py-2 text-right font-black text-slate-400 uppercase tracking-widest text-[10px]">Aksi</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-50">
                                                    {buses.map((bus: any) => (
                                                        <tr key={bus.id} className="hover:bg-white transition-colors">
                                                            <td className="px-5 py-3 font-bold text-slate-700">{bus.name}</td>
                                                            <td className="px-5 py-3 font-mono text-slate-600 uppercase">{bus.nopol}</td>
                                                            <td className="px-5 py-3 text-slate-500">{bus.seats} kursi</td>
                                                            <td className="px-5 py-3 text-right">
                                                                <div className="flex justify-end gap-1">
                                                                    <button
                                                                        onClick={() => {
                                                                            setEditingBus({ ...bus, transportGroupId: group.id });
                                                                            setShowBusModal(null);
                                                                        }}
                                                                        className="p-1.5 text-slate-300 hover:text-blue-500"
                                                                    >
                                                                        <Edit2 size={14} />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => setDeletingBusId(bus.id)}
                                                                        className="p-1.5 text-slate-300 hover:text-red-500"
                                                                    >
                                                                        <Trash2 size={14} />
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        )}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Create/Edit Armada Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl">
                        <h3 className="text-xl font-bold mb-4 text-slate-900">
                            {editingGroup ? 'Edit Armada' : 'Tambah Armada'}
                        </h3>
                        <form action={handleCreate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Nama Armada</label>
                                <input
                                    name="name"
                                    required
                                    defaultValue={editingGroup?.name || ''}
                                    placeholder="Contoh: PO Haryanto"
                                    className="w-full border rounded-xl p-3 text-slate-900"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Tipe</label>
                                <select
                                    name="type"
                                    defaultValue={editingGroup?.type || 'BUS'}
                                    className="w-full border rounded-xl p-3 text-slate-900 bg-white"
                                >
                                    <option value="BUS">Bus</option>
                                    <option value="SHIP">Kapal</option>
                                </select>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowModal(false);
                                        setEditingGroup(null);
                                    }}
                                    className="flex-1 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl"
                                >
                                    Batal
                                </button>
                                <button type="submit" className="flex-1 py-3 font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700">
                                    {editingGroup ? 'Simpan Perubahan' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Add/Edit Bus Modal */}
            {(showBusModal || editingBus) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl">
                        <h3 className="text-xl font-bold mb-4 text-slate-900">
                            {editingBus ? 'Edit Unit' : 'Tambah Unit'}
                        </h3>
                        <form action={handleAddBus} className="space-y-4">
                            {(() => {
                                const activeGroupId = showBusModal || editingBus?.transportGroupId;
                                const activeGroup = groups.find(g => g.id === activeGroupId);
                                const isShip = activeGroup?.type === 'SHIP';

                                return (
                                    <>
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 mb-1">
                                                {isShip ? 'Nama Kapal / Identitas' : 'Nomor Plat Kendaraan'}
                                            </label>
                                            <input
                                                name="nopol"
                                                required
                                                defaultValue={editingBus?.nopol || ''}
                                                placeholder={isShip ? "Contoh: KM. LABOBAR" : "Contoh: DN 1234 XY"}
                                                className="w-full border rounded-xl p-3 text-slate-900 font-mono uppercase"
                                            />
                                            <p className="text-[10px] text-slate-400 mt-1">
                                                {isShip ? 'Masukkan nama kapal beserta kode lambung jika ada.' : 'Pastikan nomor plat sesuai dengan STNK.'}
                                            </p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 mb-1">
                                                {isShip ? 'Kapasitas Penumpang' : 'Jumlah Kursi'}
                                            </label>
                                            <input
                                                name="seats"
                                                type="number"
                                                required
                                                min={1}
                                                defaultValue={editingBus?.seats || (isShip ? 200 : 50)}
                                                placeholder={isShip ? "200" : "50"}
                                                className="w-full border rounded-xl p-3 text-slate-900"
                                            />
                                        </div>
                                    </>
                                );
                            })()}

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowBusModal(null);
                                        setEditingBus(null);
                                    }}
                                    className="flex-1 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl"
                                >
                                    Batal
                                </button>
                                <button type="submit" className="flex-1 py-3 font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700">
                                    {editingBus ? 'Simpan Perubahan' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Group Confirm */}
            <ConfirmModal
                isOpen={!!deletingId}
                onClose={() => setDeletingId(null)}
                onConfirm={handleDelete}
                title="Hapus Armada?"
                description="Menghapus armada akan menghapus semua bus di dalamnya."
                variant="danger"
                confirmText="Hapus"
            />

            {/* Delete Bus Confirm */}
            <ConfirmModal
                isOpen={!!deletingBusId}
                onClose={() => setDeletingBusId(null)}
                onConfirm={handleDeleteBus}
                title="Hapus Bus?"
                description="Bus ini akan dihapus secara permanen."
                variant="danger"
                confirmText="Hapus"
            />
        </div>
    );
}
