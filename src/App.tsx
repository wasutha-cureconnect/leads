import React, { useState, useMemo } from 'react';
import { Search, Plus, Edit, Trash2, Phone, User } from 'lucide-react';
import { Button } from '@/components/UI/button';
import { Input } from '@/components/UI/input';
import { Label } from '@/components/UI/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/UI/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/UI/select';
import { Textarea } from '@/components/UI/textarea';

// Types
interface ClinicData {
  name: string;
  branch: string;
  expired: string;
}

interface Lead {
  id: number;
  fullName: string;
  phone: string;
  interest: string;
  channel: string;
  lineId: string;
  admin: string;
  branch: string;
  status: string;
  appointmentDate: string;
  callStatus: string;
  appointmentStatus: string;
  createdDate: string;
  notes: string;
}

interface LeadFormData {
  fullName: string;
  phone: string;
  interest: string;
  channel: string;
  lineId: string;
  admin: string;
  branch: string;
  status: string;
  appointmentDate: string;
  callStatus: string;
  appointmentStatus: string;
  notes: string;
}

// Mock clinic data
const clinicData: ClinicData = {
  name: 'Leads',
  branch: 'สาขาหลัก',
  expired: '2026-12-31'
};

const App: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([
    {
      id: 1,
      fullName: 'test test',
      phone: '0999999999',
      interest: 'สนใจ',
      channel: 'Facebook',
      lineId: '',
      admin: 'Admin A',
      branch: 'สาขาหลัก',
      status: 'นัดหมาย',
      appointmentDate: '',
      callStatus: '',
      appointmentStatus: 'นัดหมาย',
      createdDate: '2025-08-07',
      notes: ''
    },
    {
      id: 2,
      fullName: 'aaa aaa',
      phone: '0999999999',
      interest: 'ไม่สนใจ',
      channel: 'Line',
      lineId: 'prare111',
      admin: 'Admin B',
      branch: 'สาขาหลัก',
      status: 'นัดหมาย',
      appointmentDate: '',
      callStatus: 'โทรแล้ว',
      appointmentStatus: 'สนใจ',
      createdDate: '2025-08-07',
      notes: ''
    },
    {
      id: 3,
      fullName: 'zzzzz',
      phone: '0900000000',
      interest: 'การดูดไขมัน',
      channel: 'Instagram',
      lineId: '',
      admin: 'Admin A',
      branch: 'สาขาหลัก',
      status: 'นัดหมาย',
      appointmentDate: '',
      callStatus: 'ยังไม่ได้โทร',
      appointmentStatus: 'สนใจ',
      createdDate: '2025-08-09',
      notes: ''
    }
  ]);

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalStep, setModalStep] = useState<number>(1);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  
  const [formData, setFormData] = useState<LeadFormData>({
    fullName: '',
    phone: '',
    interest: '',
    channel: '',
    lineId: '',
    admin: '',
    branch: '',
    status: 'รอตัดสินใจ',
    appointmentDate: '',
    callStatus: '',
    appointmentStatus: '',
    notes: ''
  });

  const isExpired = new Date(clinicData.expired) < new Date();


  const interests: string[] = ['จัดฟันเหล็ก', 'จัดฟันใส', 'รากฟันเทียม', 'วีเนียร์'];
  const channels: string[] = ['Facebook', 'Instagram', 'Line', 'Google', 'เพื่อนแนะนำ', 'Walk-in'];
  const admins: string[] = ['Admin A', 'Admin B', 'Admin C'];
  const branches: string[] = ['สาขาหลัก', 'สาขา 2', 'สาขา 3'];
  const callStatuses: string[] = ['โทรแล้ว', 'ตั้งไว้โทร', 'ไม่รับสาย'];
  const appointmentStatuses: string[] = ['สนใจ,ทำนัด', 'รอตัดสินใจ'];

  // Filter leads
  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      const matchSearch = !searchTerm || 
        lead.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.phone.includes(searchTerm) ||
        lead.lineId.toLowerCase().includes(searchTerm.toLowerCase());
      return matchSearch;
    });
  }, [leads, searchTerm]);

  const handleOpenModal = (lead: Lead | null = null): void => {
    if (isExpired) return;
    
    if (lead) {
      setEditingLead(lead);
      setFormData({
        fullName: lead.fullName,
        phone: lead.phone,
        interest: lead.interest,
        channel: lead.channel,
        lineId: lead.lineId,
        admin: lead.admin,
        branch: lead.branch,
        status: lead.status,
        appointmentDate: lead.appointmentDate,
        callStatus: lead.callStatus,
        appointmentStatus: lead.appointmentStatus,
        notes: lead.notes
      });
    } else {
      setEditingLead(null);
      setFormData({
        fullName: '',
        phone: '',
        interest: '',
        channel: '',
        lineId: '',
        admin: '',
        branch: '',
        status: 'รอตัดสินใจ',
        appointmentDate: '',
        callStatus: '',
        appointmentStatus: '',
        notes: ''
      });
    }
    setModalStep(1);
    setIsModalOpen(true);
  };

  const handleCloseModal = (): void => {
    setIsModalOpen(false);
    setModalStep(1);
    setEditingLead(null);
  };

  const handleNextStep = (): void => {
    if (formData.fullName && formData.phone && formData.interest && formData.channel) {
      setModalStep(2);
    } else {
      alert('กรุณากรอกข้อมูลที่จำเป็น (*)');
    }
  };

  const handleSave = (): void => {
    if (editingLead) {
      setLeads(leads.map(l => l.id === editingLead.id ? { ...formData, id: l.id, createdDate: l.createdDate } : l));
    } else {
      const newLead: Lead = {
        ...formData,
        id: Date.now(),
        createdDate: new Date().toISOString().split('T')[0]
      };
      setLeads([...leads, newLead]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: number): void => {
    if (isExpired) return;
    if (window.confirm('คุณต้องการลบรายการนี้หรือไม่?')) {
      setLeads(leads.filter(l => l.id !== id));
    }
  };

  const formatDate = (dateStr: string): string => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    const buddhistYear = parseInt(year) + 543;
    return `${day}/${month}/${buddhistYear}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 text-white p-2 rounded-lg">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-gray-900">{clinicData.name}</h1>
            </div>
            <nav className="flex items-center gap-6">
              <a href="#" className="text-gray-600 hover:text-gray-900">Dashboard</a>
              <a href="#" className="text-indigo-600 font-medium flex items-center gap-2">
                <User className="w-4 h-4" />
                Leads
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">ตั้งค่า</a>
              <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">จัดการ Leads</h2>
          <p className="text-gray-600">รายชื่อลูกค้าที่สนใจและการติดตาม</p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="ค้นหา Lead..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-gray-300"
                />
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button
                onClick={() => handleOpenModal()}
                disabled={isExpired}
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                เพิ่ม Lead
              </Button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ชื่อมูลลูกค้า
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    การติดต่อ
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    สถานะ
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    วันที่สร้างข้อมูล
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    การดำเนินการ
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                      ไม่พบข้อมูล
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-indigo-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{lead.fullName}</div>
                            <div className="text-sm text-gray-500">{lead.interest}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm">
                          <div className="text-gray-900">{lead.phone}</div>
                          {lead.lineId && (
                            <div className="text-gray-500">{lead.lineId}</div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          {lead.callStatus && (
                            <div className="flex items-center gap-1">
                              <Phone className="w-3 h-3 text-blue-600" />
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                lead.callStatus === 'โทรแล้ว' 
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-orange-100 text-orange-700'
                              }`}>
                                {lead.callStatus}
                              </span>
                            </div>
                          )}
                          {lead.appointmentStatus && (
                            <div className={`text-xs px-2 py-1 rounded-full inline-block ${
                              lead.appointmentStatus === 'นัดหมาย'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-emerald-100 text-emerald-700'
                            }`}>
                              {lead.appointmentStatus}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">
                          {formatDate(lead.createdDate)}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleOpenModal(lead)}
                            disabled={isExpired}
                            className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                          >
                            <User className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDelete(lead.id)}
                            disabled={isExpired}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-green-600 hover:text-green-700 hover:bg-green-50"
                          >
                            <Phone className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        <Dialog open={isModalOpen} onOpenChange={handleCloseModal}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-indigo-900">
                {editingLead ? 'แก้ไขข้อมูล Lead' : 'เพิ่มข้อมูล Lead'} - หน้า {modalStep}/2
              </DialogTitle>
            </DialogHeader>

            {modalStep === 1 ? (
              <div className="space-y-4">
                <div>
                  <Label>ชื่อ-นามสกุล <span className="text-red-500">*</span></Label>
                  <Input
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="กรอกชื่อ-นามสกุล"
                  />
                </div>

                <div>
                  <Label>เบอร์ติดต่อ <span className="text-red-500">*</span></Label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="0812345678"
                  />
                </div>

                <div>
                  <Label>ความสนใจ (หัตถกรรม) <span className="text-red-500">*</span></Label>
                  <Select value={formData.interest} onValueChange={(v) => setFormData({ ...formData, interest: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="เลือกความสนใจ" />
                    </SelectTrigger>
                    <SelectContent>
                      {interests.map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>ช่องทางที่รู้จักคลินิก <span className="text-red-500">*</span></Label>
                  <Select value={formData.channel} onValueChange={(v) => setFormData({ ...formData, channel: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="เลือกช่องทาง" />
                    </SelectTrigger>
                    <SelectContent>
                      {channels.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Line ID</Label>
                  <Input
                    value={formData.lineId}
                    onChange={(e) => setFormData({ ...formData, lineId: e.target.value })}
                    placeholder="กรอก Line ID"
                  />
                </div>

                <div>
                  <Label>แอดมิน</Label>
                  <Select value={formData.admin} onValueChange={(v) => setFormData({ ...formData, admin: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="เลือกแอดมิน" />
                    </SelectTrigger>
                    <SelectContent>
                      {admins.map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>สาขา</Label>
                  <Select value={formData.branch} onValueChange={(v) => setFormData({ ...formData, branch: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="เลือกสาขา" />
                    </SelectTrigger>
                    <SelectContent>
                      {branches.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <Label>สถานะการโทร</Label>
                  <Select value={formData.callStatus} onValueChange={(v) => setFormData({ ...formData, callStatus: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="เลือกสถานะการโทร" />
                    </SelectTrigger>
                    <SelectContent>
                      {callStatuses.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>สถานะนัดหมาย</Label>
                  <Select value={formData.appointmentStatus} onValueChange={(v) => setFormData({ ...formData, appointmentStatus: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="เลือกสถานะนัดหมาย" />
                    </SelectTrigger>
                    <SelectContent>
                      {appointmentStatuses.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                {formData.appointmentStatus === 'นัดหมาย' && (
                  <div>
                    <Label>วันและเวลานัด</Label>
                    <Input
                      type="datetime-local"
                      value={formData.appointmentDate}
                      onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })}
                    />
                  </div>
                )}

                <div>
                  <Label>รายละเอียดเพิ่มเติม</Label>
                  <Textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="กรอกรายละเอียดเพิ่มเติม"
                    rows={4}
                  />
                </div>
              </div>
            )}

            <DialogFooter>
              {modalStep === 1 ? (
                <>
                  <Button variant="outline" onClick={handleCloseModal}>ยกเลิก</Button>
                  <Button onClick={handleNextStep} className="bg-indigo-600 hover:bg-indigo-700">
                    ถัดไป
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" onClick={() => setModalStep(1)}>ย้อนกลับ</Button>
                  <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700">
                    บันทึก
                  </Button>
                </>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default App;