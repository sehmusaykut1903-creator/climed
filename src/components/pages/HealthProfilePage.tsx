import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { MedicationRecord } from '../../types';
import {
  UserCheck,
  Plus,
  Trash2,
  Edit2,
  Download,
  AlertTriangle,
  Shield,
  Lock,
  Heart,
  Pill,
  Activity,
  CheckCircle,
  FileText,
  MapPin,
  Calendar,
  Sparkles,
  RefreshCw,
  X
} from 'lucide-react';

export const HealthProfilePage: React.FC = () => {
  const {
    userProfile,
    updateUserProfile,
    addMedication,
    updateMedication,
    deleteMedication,
    exportHealthProfileJson,
    resetSyntheticData,
    allProvincesList
  } = useApp();

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    fullName: userProfile.fullName,
    ageGroup: userProfile.ageGroup,
    province: userProfile.province,
    district: userProfile.district,
    biologicalSex: userProfile.biologicalSex || 'Erkek',
  });

  const [isMedModalOpen, setIsMedModalOpen] = useState(false);
  const [editingMedId, setEditingMedId] = useState<string | null>(null);
  const [medForm, setMedForm] = useState<Omit<MedicationRecord, 'id'>>({
    name: '',
    genericName: '',
    drugClass: '',
    dosage: '',
    frequency: 'Günde 1 kez',
    startDate: new Date().toISOString().split('T')[0],
    notes: ''
  });

  const [newConditionInput, setNewConditionInput] = useState('');
  const [newAllergyInput, setNewAllergyInput] = useState('');
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const availableConditions = [
    'Hipertansiyon',
    'Diyabet (Tip 2)',
    'Astım',
    'KOAH',
    'Kardiyovasküler Hastalık',
    'Kronik Böbrek Yetmezliği',
    'Kalp Yetersizliği',
    'Alerjik Rinit',
    'Tiroid Hastalığı'
  ];

  const handleOpenAddMed = () => {
    setEditingMedId(null);
    setMedForm({
      name: '',
      genericName: '',
      drugClass: '',
      dosage: '',
      frequency: 'Günde 1 kez',
      startDate: new Date().toISOString().split('T')[0],
      notes: ''
    });
    setIsMedModalOpen(true);
  };

  const handleOpenEditMed = (med: MedicationRecord) => {
    setEditingMedId(med.id);
    setMedForm({
      name: med.name,
      genericName: med.genericName,
      drugClass: med.drugClass,
      dosage: med.dosage,
      frequency: med.frequency,
      startDate: med.startDate,
      notes: med.notes || ''
    });
    setIsMedModalOpen(true);
  };

  const handleSaveMed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medForm.name.trim()) return;

    if (editingMedId) {
      updateMedication(editingMedId, medForm);
      setFeedbackMsg('İlaç kaydı başarıyla güncellendi.');
    } else {
      addMedication(medForm);
      setFeedbackMsg('Yeni ilaç profiline eklendi.');
    }
    setIsMedModalOpen(false);
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

  const handleToggleCondition = (cond: string) => {
    const current = userProfile.conditions;
    if (current.includes(cond)) {
      updateUserProfile({ conditions: current.filter((c) => c !== cond) });
    } else {
      updateUserProfile({ conditions: [...current, cond] });
    }
  };

  const handleAddCustomCondition = () => {
    if (!newConditionInput.trim()) return;
    if (!userProfile.conditions.includes(newConditionInput.trim())) {
      updateUserProfile({ conditions: [...userProfile.conditions, newConditionInput.trim()] });
    }
    setNewConditionInput('');
  };

  const handleAddAllergy = () => {
    if (!newAllergyInput.trim()) return;
    if (!userProfile.allergies.includes(newAllergyInput.trim())) {
      updateUserProfile({ allergies: [...userProfile.allergies, newAllergyInput.trim()] });
    }
    setNewAllergyInput('');
  };

  const handleRemoveAllergy = (allergy: string) => {
    updateUserProfile({ allergies: userProfile.allergies.filter((a) => a !== allergy) });
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile(profileForm);
    setIsEditingProfile(false);
    setFeedbackMsg('Kişisel profil bilgileri kaydedildi.');
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Notice */}
      <DemoBadge variant="banner" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Bireysel Sağlık ve Çevresel Maruziyet Profilim
            </h1>
            <DemoBadge variant="compact" />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Kronik durumlarınız, düzenli ilaçlarınız ve yerel çevresel riskler için kişiselleştirilmiş gösterim profili.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            onClick={exportHealthProfileJson}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 transition shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-teal-600" />
            <span>Profili Dışa Aktar (JSON)</span>
          </button>

          <button
            onClick={() => setDeleteConfirmOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition"
            title="Örnek verileri sıfırla"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sıfırla</span>
          </button>
        </div>
      </div>

      {/* Feedback Toast */}
      {feedbackMsg && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 rounded-2xl text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2 animate-in fade-in">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* Privacy Guarantee & Architecture Disclaimer Box */}
      <div className="bg-gradient-to-r from-teal-900/10 to-slate-900/10 dark:from-teal-950/40 dark:to-slate-900/40 p-4 rounded-3xl border border-teal-500/20 text-xs space-y-2">
        <div className="flex items-center gap-2 font-bold text-teal-900 dark:text-teal-300">
          <Shield className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>KİŞİSEL SAĞLIK VERİLERİ GÜVENLİK VE GİZLİLİK MİMARİSİ</span>
        </div>
        <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
          Bu uygulama bir prototiptir. Sağlık verileriniz yalnızca tarayıcınızın yerel hafızasında (localStorage) güvenle tutulur; merkezi bir klinik veritabanına aktarılmaz. Kişisel sağlık verileri araştırma analitik veritabanından kesin olarak ayrılmıştır ve kullanıcının açık onayı olmadan harici AI servislerine iletilmez.
        </p>
      </div>

      {/* 2-Column Main Section: Profile Card (Left) + Medication List (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col: Demographics & Conditions (5 Cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Identity Card */}
          <div className="bg-white dark:bg-[#17263D] p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-600 to-emerald-500 text-white flex items-center justify-center font-bold text-base shadow-sm">
                  {userProfile.fullName.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    {userProfile.fullName}
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    {userProfile.province} / {userProfile.district} • Yaş Grubu: {userProfile.ageGroup}
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  if (!isEditingProfile) {
                    setProfileForm({
                      fullName: userProfile.fullName,
                      ageGroup: userProfile.ageGroup,
                      province: userProfile.province,
                      district: userProfile.district,
                      biologicalSex: userProfile.biologicalSex || 'Erkek',
                    });
                  }
                  setIsEditingProfile(!isEditingProfile);
                }}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition"
                title="Profili Düzenle"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            </div>

            {/* Profile Edit Form Inline */}
            {isEditingProfile ? (
              <form onSubmit={handleSaveProfile} className="space-y-3 pt-1">
                <div>
                  <label className="text-[11px] font-bold text-slate-500">Ad Soyad (Rumuz):</label>
                  <input
                    type="text"
                    value={profileForm.fullName}
                    onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
                    className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-500">Yaş Grubu:</label>
                    <select
                      value={profileForm.ageGroup}
                      onChange={(e) => setProfileForm({ ...profileForm, ageGroup: e.target.value })}
                      className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mt-1"
                    >
                      <option value="18-29">18-29</option>
                      <option value="30-44">30-44</option>
                      <option value="45-54">45-54</option>
                      <option value="55-64">55-64</option>
                      <option value="65+">65 ve Üzeri</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500">Biyolojik Cinsiyet:</label>
                    <select
                      value={profileForm.biologicalSex}
                      onChange={(e) => setProfileForm({ ...profileForm, biologicalSex: e.target.value as any })}
                      className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mt-1"
                    >
                      <option value="Erkek">Erkek</option>
                      <option value="Kadın">Kadın</option>
                      <option value="Belirtmek İstemiyorum">Belirtmek İstemiyorum</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-500">İl:</label>
                    <select
                      value={profileForm.province}
                      onChange={(e) => setProfileForm({ ...profileForm, province: e.target.value })}
                      className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mt-1"
                    >
                      {allProvincesList.map((p) => (
                        <option key={p.id} value={p.name}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500">İlçe:</label>
                    <input
                      type="text"
                      value={profileForm.district}
                      onChange={(e) => setProfileForm({ ...profileForm, district: e.target.value })}
                      className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mt-1"
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition"
                  >
                    Kaydet
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditingProfile(false)}
                    className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-semibold"
                  >
                    İptal
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                  <span className="text-slate-400 block text-[10.5px]">İkamet İli</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{userProfile.province}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                  <span className="text-slate-400 block text-[10.5px]">İlçe</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{userProfile.district}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                  <span className="text-slate-400 block text-[10.5px]">Yaş Grubu</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{userProfile.ageGroup} Yaş</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                  <span className="text-slate-400 block text-[10.5px]">Biyolojik Cinsiyet</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{userProfile.biologicalSex || 'Belirtilmedi'}</span>
                </div>
              </div>
            )}
          </div>

          {/* Conditions Selector */}
          <div className="bg-white dark:bg-[#17263D] p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-rose-500" />
                Mevcut Kronik Sağlık Durumları
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                {userProfile.conditions.length} Seçili
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {availableConditions.map((cond) => {
                const isSelected = userProfile.conditions.includes(cond);
                return (
                  <button
                    key={cond}
                    onClick={() => handleToggleCondition(cond)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1 ${
                      isSelected
                        ? 'bg-teal-600 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    <span>{cond}</span>
                    {isSelected && <CheckCircle className="w-3 h-3 ml-0.5" />}
                  </button>
                );
              })}
            </div>

            {/* Custom Condition Add */}
            <div className="flex gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <input
                type="text"
                placeholder="Başka bir durum ekle..."
                value={newConditionInput}
                onChange={(e) => setNewConditionInput(e.target.value)}
                className="flex-1 text-xs px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
              <button
                type="button"
                onClick={handleAddCustomCondition}
                className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl hover:bg-slate-200"
              >
                Ekle
              </button>
            </div>
          </div>

          {/* Allergies Box */}
          <div className="bg-white dark:bg-[#17263D] p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
            <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Alerjiler ve Çevresel Hassasiyetler
            </span>

            <div className="flex flex-wrap gap-1.5">
              {userProfile.allergies.map((allergy) => (
                <span
                  key={allergy}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50 text-xs font-semibold"
                >
                  {allergy}
                  <button
                    onClick={() => handleRemoveAllergy(allergy)}
                    className="hover:text-rose-600 ml-0.5"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>

            <div className="flex gap-2 pt-1">
              <input
                type="text"
                placeholder="Alerji ekle (Örn: Polen, Toz, Penisilin)..."
                value={newAllergyInput}
                onChange={(e) => setNewAllergyInput(e.target.value)}
                className="flex-1 text-xs px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
              <button
                type="button"
                onClick={handleAddAllergy}
                className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl hover:bg-slate-200"
              >
                Ekle
              </button>
            </div>
          </div>
        </div>

        {/* Right Col: Medication Profile (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white dark:bg-[#17263D] p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                  <Pill className="w-5 h-5 text-teal-600" />
                  Kullanılan İlaçlar ve Çevresel Güvenlik Takibi
                </h3>
                <p className="text-xs text-slate-400">
                  Sıcak hava dalgası ve partikül madde kirliliğinde hekim rehberliği eşliğinde izlenen ilaçlar
                </p>
              </div>

              <button
                onClick={handleOpenAddMed}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-xs transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>İlaç Ekle</span>
              </button>
            </div>

            {/* Medications List */}
            {userProfile.medications.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs">
                Henüz kayıtlı ilaç bulunmamaktadır. "İlaç Ekle" butonuna basarak ekleyebilirsiniz.
              </div>
            ) : (
              <div className="space-y-3">
                {userProfile.medications.map((med) => (
                  <div
                    key={med.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex flex-col sm:flex-row sm:items-start justify-between gap-3 hover:border-teal-300 dark:hover:border-teal-700 transition"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                          {med.name}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 font-semibold">
                          {med.drugClass || 'Klinik İlaç'}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap gap-x-3 gap-y-0.5">
                        <span>Etken Madde: <strong>{med.genericName || 'Belirtilmedi'}</strong></span>
                        <span>Doz: <strong>{med.dosage}</strong></span>
                        <span>Sıklık: <strong>{med.frequency}</strong></span>
                        <span>Başlangıç: {med.startDate}</span>
                      </div>
                      {med.notes && (
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900/50 p-2 rounded-xl mt-1 border border-slate-200/60 dark:border-slate-700/60">
                          {med.notes}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1 self-end sm:self-start">
                      <button
                        onClick={() => handleOpenEditMed(med)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
                        title="Düzenle"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteMedication(med.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 transition"
                        title="Sil"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Account & Data Rights Footer */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
            <div>
              <span className="font-semibold block text-slate-700 dark:text-slate-300">
                KVKK & Veri Hakları
              </span>
              <span className="text-[11px]">
                Kişisel verilerinizin sistemden kalıcı olarak silinmesini veya dışa aktarımını dilediğiniz an talep edebilirsiniz.
              </span>
            </div>

            {!deleteConfirmOpen ? (
              <button
                onClick={() => setDeleteConfirmOpen(true)}
                className="text-rose-600 dark:text-rose-400 font-semibold hover:underline text-xs whitespace-nowrap sm:ml-4 self-start sm:self-auto"
              >
                Verileri Sıfırla / Sil
              </button>
            ) : (
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">Emin misiniz?</span>
                <button
                  onClick={() => {
                    resetSyntheticData();
                    setDeleteConfirmOpen(false);
                    setIsEditingProfile(false);
                    setFeedbackMsg('Profil verileri başarıyla varsayılan değerlere sıfırlandı.');
                    setTimeout(() => setFeedbackMsg(null), 3500);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] transition"
                >
                  Evet, Sıfırla
                </button>
                <button
                  onClick={() => setDeleteConfirmOpen(false)}
                  className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-[11px] transition"
                >
                  İptal
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Medication Add/Edit Modal */}
      {isMedModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-[#17263D] w-full max-w-md rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-2xl space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {editingMedId ? 'İlaç Kaydını Düzenle' : 'Yeni İlaç Kaydı Ekle'}
              </h3>
              <button
                onClick={() => setIsMedModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMed} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  İlaç Ticari Adı:
                </label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Delix Protect, Lasix, Beloc ZOK..."
                  value={medForm.name}
                  onChange={(e) => setMedForm({ ...medForm, name: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    Etken Madde:
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: Ramipril, Furosemid..."
                    value={medForm.genericName}
                    onChange={(e) => setMedForm({ ...medForm, genericName: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    İlaç Sınıfı:
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: ACE İnhibitörü, Diüretik..."
                    value={medForm.drugClass}
                    onChange={(e) => setMedForm({ ...medForm, drugClass: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    Kullanıcı Dozu:
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: 5 mg, 1 puf, 100 mcg..."
                    value={medForm.dosage}
                    onChange={(e) => setMedForm({ ...medForm, dosage: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    Kullanım Sıklığı:
                  </label>
                  <input
                    type="text"
                    placeholder="Günde 1 kez, İhtiyaç halinde..."
                    value={medForm.frequency}
                    onChange={(e) => setMedForm({ ...medForm, frequency: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Çevresel / Sıcaklık / Hatırlatıcı Notları:
                </label>
                <textarea
                  rows={2}
                  placeholder="Örn: Sıcak dalgasında tansiyon düşerse hekim aranacak, 25°C altında sakla..."
                  value={medForm.notes}
                  onChange={(e) => setMedForm({ ...medForm, notes: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mt-1"
                />
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition shadow-sm"
                >
                  {editingMedId ? 'Değişiklikleri Kaydet' : 'İlacı Ekle'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsMedModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold"
                >
                  İptal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
