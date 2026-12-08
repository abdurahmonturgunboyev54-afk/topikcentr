    /* =====================================================================
       INDEX.JS — TOPIK CENTR APPLICATION STATE, REGISTRATION & CRM ENGINE
       ===================================================================== */

    const INITIAL_SETTINGS = {
      slogan: 'Koreys tilini o‘rganing, kelajagingiz sari dadil qadam tashlang!',
      sub_slogan:
        'TOPIK CENTR — Koreyada ta\'lim olish, yangi imkoniyatlarni kashf etish va kelajagingizni qurish sari ishonchli qadam.',
      about_text:
        'TOPIK CENTR 4 yildan beri o‘quvchilarga koreys tilini zamonaviy metodika asosida mukammal o‘rgatib, xalqaro TOPIK imtihonlariga yuqori darajada tayyorlab kelmoqda. Bizning bitiruvchilarimiz Janubiy Koreyaning Seul, Pusan va Tedjon shaharlaridagi nufuzli universitetlarida grant (GKS) va shartnoma asosida muvaffaqiyatli tahsil olishmoqda.',
      stat_years: '4+',
      stat_sent: '160+',
      stat_current: '190+',
      stat_teachers: '2',
      address: 'Toshkent shahri, Chilonzor tumani, Bunyodkor ko‘chasi (TOPIK CENTR)',
      telegram_url: 'https://t.me/topikcentr',
      instagram_url: 'https://instagram.com/topikcentr',
      phone: '+998 90 123 45 67',
      extra_blocks: [
        {
          id: 'ext-1',
          title: 'Koreyada o‘qish va Viza maslahatlari',
          description:
            'D-4 til kurslari hamda D-2 bakalavr/magistratura dasturlari uchun hujjatlarni tayyorlash, universitet tanlash va elchixona suhbatiga maxsus tayyorgarlik.'
        },
        {
          id: 'ext-2',
          title: 'Haftalik Mock TOPIK Sinovlari',
          description:
            'Har yakshanba haqiqiy imtihon muhitida Listening, Reading va Writing bo‘limlari bo‘yicha sinov imtihonlari hamda batafsil tahlil.'
        },
        {
          id: 'ext-3',
          title: 'Speaking Club va Koreya Madaniyati',
          description:
            'Koreys tilida erkin so‘zlashish ko‘nikmasini rivojlantirish uchun jonli muloqot darslari, madaniy tadbirlar va interaktiv o‘yinlar.'
        }
      ]
    };

    const INITIAL_TEACHERS = [
      {
        id: 'teacher-temur',
        first_name: 'Temur',
        last_name: 'Ibragimov',
        topik_level: 'TOPIK 5',
        experience: '5 yil',
        sent_students: 150,
        current_students: 100,
        bio: 'TOPIK 5 daraja sohibi. 5 yillik pedagogik tajriba davomida 150 dan ortiq o‘quvchini Janubiy Koreyaning top universitetlariga yuborgan. Grammatika va TOPIK II strategiyalari bo‘yicha kuchli mutaxassis.',
        photo_url:
          'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=80'
      },
      {
        id: 'teacher-mubina',
        first_name: 'Mubina',
        last_name: '',
        topik_level: 'TOPIK 4',
        experience: '3,5 yil',
        sent_students: 10,
        current_students: 90,
        bio: 'TOPIK 4 daraja sohibasi. Boshlang‘ich va o‘rta darajadagi o‘quvchilarga koreys tilini oson, tushunarli va qiziqarli uslubda o‘rgatish hamda talaffuzni mukammallashtirish bo‘yicha tajribali ustoz.',
        photo_url:
          'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80'
      }
    ];

    const INITIAL_STUDENTS = [
      {
        id: 'st-1',
        first_name: 'Sardor',
        last_name: 'Karimov',
        phone: '+998 90 451 22 11',
        teacher_id: 'teacher-temur',
        teacher_name: 'Temur Ibragimov',
        has_studied: true,
        level: '3A',
        days_group: 'Dushanba — Chorshanba — Juma',
        time_slot: '08:00 – 09:30',
        status: 'Qabul qilindi',
        created_at: '2026-11-12T09:15:00Z'
      },
      {
        id: 'st-2',
        first_name: 'Madina',
        last_name: 'Toshpo‘latova',
        phone: '+998 93 789 44 10',
        teacher_id: 'teacher-mubina',
        teacher_name: 'Mubina',
        has_studied: false,
        level: 'Yangi',
        days_group: 'Seshanba — Payshanba — Shanba',
        time_slot: '09:30 – 11:00',
        status: 'Qabul qilindi',
        created_at: '2026-11-18T11:30:00Z'
      },
      {
        id: 'st-3',
        first_name: 'Javohir',
        last_name: 'Raxmonov',
        phone: '+998 99 312 88 05',
        teacher_id: 'teacher-temur',
        teacher_name: 'Temur Ibragimov',
        has_studied: true,
        level: '4A',
        days_group: 'Dushanba — Chorshanba — Juma',
        time_slot: '14:00 – 15:30',
        status: 'Qabul qilindi',
        created_at: '2026-11-25T14:20:00Z'
      },
      {
        id: 'st-4',
        first_name: 'Nilufar',
        last_name: 'Azimova',
        phone: '+998 91 555 63 29',
        teacher_id: 'teacher-mubina',
        teacher_name: 'Mubina',
        has_studied: true,
        level: '1B',
        days_group: 'Seshanba — Payshanba — Shanba',
        time_slot: '15:30 – 17:00',
        status: 'Yangi',
        created_at: '2026-12-07T16:40:00Z'
      }
    ];

    const LEVELS = ['1A', '1B', '2A', '2B', '3A', '3B', '4A', '4B', '5A', '5B'];
    const DAYS_GROUPS = [
      { label: '1-guruh', days: 'Dushanba — Chorshanba — Juma' },
      { label: '2-guruh', days: 'Seshanba — Payshanba — Shanba' }
    ];
    const TIME_SLOTS = [
      { time: '08:00 – 09:30', shift: 'Ertalabki smena (90 daqiqa)' },
      { time: '09:30 – 11:00', shift: 'Ertalabki smena (90 daqiqa)' },
      { time: '14:00 – 15:30', shift: 'Tushdan keyingi smena (90 daqiqa)' },
      { time: '15:30 – 17:00', shift: 'Tushdan keyingi smena (90 daqiqa)' }
    ];

    function loadStorage(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    }

    function saveStorage(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        console.error('Storage error:', e);
      }
    }

    const state = {
      settings: loadStorage('tc_html_settings_v1', INITIAL_SETTINGS),
      teachers: loadStorage('tc_html_teachers_v1', INITIAL_TEACHERS),
      students: loadStorage('tc_html_students_v1', INITIAL_STUDENTS),

      mobileMenu: false,
      isAdmin: false,
      adminLoginOpen: false,
      loginUsername: 'Mubina',
      loginPassword: '',
      showPassword: false,
      loginError: '',

      registerOpen: false,
      regStep: 1,
      regSubmitting: false,
      regSuccess: false,
      regError: '',
      regForm: {
        teacher_id: '',
        teacher_name: '',
        has_studied: null,
        level: 'Yangi',
        first_name: '',
        last_name: '',
        phone: '+998 ',
        days_group: '',
        time_slot: ''
      },

      adminTab: 'students',
      appSubTab: 'Yangi',
      searchQuery: '',
      filterTeacher: 'ALL',
      filterLevel: 'ALL',
      filterDays: 'ALL',
      currentPage: 1,
      pageSize: 8,

      editingStudentId: null,
      editingTeacherId: null,
      addingTeacher: false,
      addInfoOpen: false,
      editingInfoId: null,
      confirmAction: null,
      toastMessage: ''
    };

    function persistAll() {
      saveStorage('tc_html_settings_v1', state.settings);
      saveStorage('tc_html_teachers_v1', state.teachers);
      saveStorage('tc_html_students_v1', state.students);
    }

    function showToast(msg) {
      state.toastMessage = msg;
      render();
      setTimeout(() => {
        state.toastMessage = '';
        render();
      }, 2500);
    }

    function escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function formatUzPhone(value) {
      if (!value.startsWith('+998')) value = '+998 ';
      const digits = value.replace(/\D/g, '').slice(0, 12);
      let out = '+998';
      if (digits.length > 3) out += ' ' + digits.slice(3, 5);
      if (digits.length > 5) out += ' ' + digits.slice(5, 8);
      if (digits.length > 8) out += ' ' + digits.slice(8, 10);
      if (digits.length > 10) out += ' ' + digits.slice(10, 12);
      return out;
    }

    // =====================================================================
    // EVENT HANDLERS
    // =====================================================================

    function openAdminLogin() {
      state.loginUsername = 'Mubina';
      state.loginPassword = '';
      state.loginError = '';
      state.adminLoginOpen = true;
      render();
    }

    function submitAdminLogin(e) {
      e.preventDefault();
      const u = (document.getElementById('adminLoginUser')?.value || '').trim();
      const p = document.getElementById('adminLoginPass')?.value || '';
      if (u.toLowerCase() === 'mubina' && p === 'topikcentir01') {
        state.isAdmin = true;
        state.adminLoginOpen = false;
        state.loginError = '';
        render();
      } else {
        state.loginError = 'Login yoki parol noto‘g‘ri! (Login: Mubina)';
        render();
      }
    }

    function openRegistration(teacherId = null) {
      state.regSuccess = false;
      state.regError = '';
      state.regSubmitting = false;
      if (teacherId) {
        const t = state.teachers.find((item) => item.id === teacherId);
        if (t) {
          state.regForm = {
            teacher_id: t.id,
            teacher_name: `${t.first_name} ${t.last_name || ''}`.trim(),
            has_studied: null,
            level: 'Yangi',
            first_name: '',
            last_name: '',
            phone: '+998 ',
            days_group: '',
            time_slot: ''
          };
          state.regStep = 2;
          state.registerOpen = true;
          render();
          return;
        }
      }
      state.regForm = {
        teacher_id: '',
        teacher_name: '',
        has_studied: null,
        level: 'Yangi',
        first_name: '',
        last_name: '',
        phone: '+998 ',
        days_group: '',
        time_slot: ''
      };
      state.regStep = 1;
      state.registerOpen = true;
      render();
    }

    function selectRegTeacher(teacherId) {
      const t = state.teachers.find((item) => item.id === teacherId);
      if (!t) return;
      state.regForm.teacher_id = t.id;
      state.regForm.teacher_name = `${t.first_name} ${t.last_name || ''}`.trim();
      state.regStep = 2;
      render();
    }

    function chooseStudied(studied) {
      state.regForm.has_studied = studied;
      if (!studied) {
        state.regForm.level = 'Yangi';
        state.regStep = 3;
      } else if (state.regForm.level === 'Yangi') {
        state.regForm.level = '1A';
      }
      render();
    }

    function handleStep3Next() {
      const fn = (document.getElementById('regFirstName')?.value || '').trim();
      const ln = (document.getElementById('regLastName')?.value || '').trim();
      const ph = (document.getElementById('regPhone')?.value || '').trim();
      state.regForm.first_name = fn;
      state.regForm.last_name = ln;
      state.regForm.phone = ph;

      if (!fn || !ln) {
        state.regError = 'Iltimos, ism va familiyangizni to‘liq kiriting.';
        render();
        return;
      }
      if (ph.replace(/\D/g, '').length !== 12) {
        state.regError = 'Telefon raqamini +998 XX XXX XX XX formatida to‘liq kiriting.';
        render();
        return;
      }
      state.regError = '';
      state.regStep = 4;
      render();
    }

    function submitRegistrationForm() {
      if (state.regSubmitting) return;
      state.regSubmitting = true;
      render();

      const newRecord = {
        id: 'st-' + Date.now(),
        first_name: state.regForm.first_name,
        last_name: state.regForm.last_name,
        phone: state.regForm.phone,
        teacher_id: state.regForm.teacher_id,
        teacher_name: state.regForm.teacher_name,
        has_studied: Boolean(state.regForm.has_studied),
        level: state.regForm.has_studied ? state.regForm.level : 'Yangi',
        days_group: state.regForm.days_group,
        time_slot: state.regForm.time_slot,
        status: 'Yangi',
        created_at: new Date().toISOString()
      };

      state.students.unshift(newRecord);
      persistAll();
      state.regSubmitting = false;
      state.regSuccess = true;
      render();

      setTimeout(() => {
        state.regSuccess = false;
        state.registerOpen = false;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 2200);
    }

    function exportStudentsCSV(filteredList) {
      const headers = [
        '№',
        'Ism',
        'Familiya',
        'Telefon',
        'Ustoz',
        'Daraja',
        'Dars kunlari',
        'Dars vaqti',
        'Sana',
        'Holati'
      ];
      const rows = filteredList.map((s, idx) => [
        idx + 1,
        s.first_name,
        s.last_name,
        s.phone,
        s.teacher_name,
        s.level,
        s.days_group,
        s.time_slot,
        new Date(s.created_at).toLocaleDateString('uz-UZ'),
        s.status
      ]);
      const csv =
        '\uFEFF' + [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'TOPIK_CENTR_Oquvchilar.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

    function saveSettingsFromForm(e) {
      e.preventDefault();
      state.settings.slogan = document.getElementById('setSlogan').value;
      state.settings.sub_slogan = document.getElementById('setSubSlogan').value;
      state.settings.about_text = document.getElementById('setAbout').value;
      state.settings.stat_years = document.getElementById('setStatYears').value;
      state.settings.stat_sent = document.getElementById('setStatSent').value;
      state.settings.stat_current = document.getElementById('setStatCurrent').value;
      state.settings.stat_teachers = document.getElementById('setStatTeachers').value;
      state.settings.address = document.getElementById('setAddress').value;
      state.settings.phone = document.getElementById('setPhone').value;
      state.settings.telegram_url = document.getElementById('setTelegram').value;
      state.settings.instagram_url = document.getElementById('setInstagram').value;
      persistAll();
      showToast('Sayt ma’lumotlari saqlandi!');
    }

    function saveNewInfoBlock(e) {
      e.preventDefault();
      const title = (document.getElementById('newInfoTitle')?.value || '').trim();
      const desc = (document.getElementById('newInfoDesc')?.value || '').trim();
      if (!title || !desc) return;
      state.settings.extra_blocks = state.settings.extra_blocks || [];
      state.settings.extra_blocks.push({
        id: 'ext-' + Date.now(),
        title,
        description: desc
      });
      persistAll();
      state.addInfoOpen = false;
      showToast('Yangi ma’lumot saytga qo‘shildi!');
    }

    function saveEditedInfoBlock(e) {
      e.preventDefault();
      const title = (document.getElementById('editInfoTitle')?.value || '').trim();
      const desc = (document.getElementById('editInfoDesc')?.value || '').trim();
      if (!title || !desc) return;
      state.settings.extra_blocks = (state.settings.extra_blocks || []).map((b) =>
        b.id === state.editingInfoId ? { ...b, title, description: desc } : b
      );
      persistAll();
      state.editingInfoId = null;
      showToast('Ma’lumot yangilandi!');
    }

    function saveStudentEdit(e) {
      e.preventDefault();
      state.students = state.students.map((s) =>
        s.id === state.editingStudentId
          ? {
              ...s,
              first_name: document.getElementById('editStFirst').value.trim(),
              last_name: document.getElementById('editStLast').value.trim(),
              phone: document.getElementById('editStPhone').value.trim(),
              teacher_name: document.getElementById('editStTeacher').value,
              level: document.getElementById('editStLevel').value.trim(),
              days_group: document.getElementById('editStDays').value,
              time_slot: document.getElementById('editStTime').value
            }
          : s
      );
      persistAll();
      state.editingStudentId = null;
      showToast('O‘quvchi ma’lumotlari yangilandi!');
    }

    function saveTeacherForm(e) {
      e.preventDefault();
      const payload = {
        first_name: document.getElementById('editTcFirst').value.trim(),
        last_name: document.getElementById('editTcLast').value.trim(),
        topik_level: document.getElementById('editTcTopik').value.trim(),
        experience: document.getElementById('editTcExp').value.trim(),
        sent_students: Number(document.getElementById('editTcSent').value || 0),
        current_students: Number(document.getElementById('editTcCurr').value || 0),
        bio: document.getElementById('editTcBio').value.trim(),
        photo_url: document.getElementById('editTcPhoto').value.trim()
      };

      if (state.addingTeacher) {
        state.teachers.push({ id: 'teacher-' + Date.now(), ...payload });
        state.addingTeacher = false;
        showToast('Yangi ustoz qo‘shildi!');
      } else if (state.editingTeacherId) {
        state.teachers = state.teachers.map((t) =>
          t.id === state.editingTeacherId ? { ...t, ...payload } : t
        );
        state.editingTeacherId = null;
        showToast('Ustoz ma’lumotlari saqlandi!');
      }
      persistAll();
    }

    // =====================================================================
    // RENDER FUNCTIONS
    // =====================================================================

    function renderAdminDashboard() {
      const accepted = state.students.filter((s) => s.status === 'Qabul qilindi');
      const newApps = state.students.filter((s) => s.status === 'Yangi');
      const rejectedApps = state.students.filter((s) => s.status === 'Rad etildi');
      const temurCount = accepted.filter((s) =>
        s.teacher_name.toLowerCase().includes('temur')
      ).length;
      const mubinaCount = accepted.filter((s) =>
        s.teacher_name.toLowerCase().includes('mubina')
      ).length;

      const filtered = accepted.filter((s) => {
        const q = state.searchQuery.toLowerCase();
        const mSearch =
          s.first_name.toLowerCase().includes(q) ||
          s.last_name.toLowerCase().includes(q) ||
          s.phone.toLowerCase().includes(q) ||
          s.teacher_name.toLowerCase().includes(q);
        const mTeacher =
          state.filterTeacher === 'ALL' ||
          s.teacher_name.toLowerCase().includes(state.filterTeacher.toLowerCase());
        const mLevel = state.filterLevel === 'ALL' || s.level === state.filterLevel;
        const mDays = state.filterDays === 'ALL' || s.days_group === state.filterDays;
        return mSearch && mTeacher && mLevel && mDays;
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
      if (state.currentPage > totalPages) state.currentPage = totalPages;
      const paginated = filtered.slice(
        (state.currentPage - 1) * state.pageSize,
        state.currentPage * state.pageSize
      );

      let tabHtml = '';

      if (state.adminTab === 'students') {
        tabHtml = `
          <div class="space-y-4 fade-in">
            <div class="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap gap-3 items-center justify-between">
              <div class="relative flex-1 min-w-[220px]">
                <input
                  id="admSearch"
                  type="text"
                  value="${escapeHtml(state.searchQuery)}"
                  oninput="state.searchQuery = this.value; state.currentPage = 1; render();"
                  placeholder="Ism, familiya, telefon yoki ustoz bo‘yicha qidirish..."
                  class="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0B192C]"
                />
              </div>
              <select onchange="state.filterTeacher = this.value; state.currentPage = 1; render();" class="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
                <option value="ALL" ${state.filterTeacher === 'ALL' ? 'selected' : ''}>Barcha ustozlar</option>
                <option value="Temur" ${state.filterTeacher === 'Temur' ? 'selected' : ''}>Temur o‘quvchilari</option>
                <option value="Mubina" ${state.filterTeacher === 'Mubina' ? 'selected' : ''}>Mubina o‘quvchilari</option>
              </select>
              <select onchange="state.filterLevel = this.value; state.currentPage = 1; render();" class="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
                <option value="ALL" ${state.filterLevel === 'ALL' ? 'selected' : ''}>Barcha darajalar</option>
                ${['Yangi', ...LEVELS]
                  .map(
                    (l) => `<option value="${l}" ${state.filterLevel === l ? 'selected' : ''}>${l}</option>`
                  )
                  .join('')}
              </select>
              <select onchange="state.filterDays = this.value; state.currentPage = 1; render();" class="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
                <option value="ALL" ${state.filterDays === 'ALL' ? 'selected' : ''}>Barcha kunlar</option>
                <option value="Dushanba — Chorshanba — Juma" ${state.filterDays === 'Dushanba — Chorshanba — Juma' ? 'selected' : ''}>Du — Chor — Ju</option>
                <option value="Seshanba — Payshanba — Shanba" ${state.filterDays === 'Seshanba — Payshanba — Shanba' ? 'selected' : ''}>Se — Pay — Sha</option>
              </select>
              <button onclick="exportStudentsCSV(arguments[0])" data-export class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition flex items-center gap-1.5">
                <i data-lucide="download" class="w-4 h-4"></i> Excel Eksport
              </button>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
              <table class="w-full text-left border-collapse text-sm">
                <thead>
                  <tr class="bg-[#0B192C] text-white">
                    <th class="p-3.5">№</th>
                    <th class="p-3.5">Ism</th>
                    <th class="p-3.5">Familiya</th>
                    <th class="p-3.5">Telefon raqami</th>
                    <th class="p-3.5">Ustoz</th>
                    <th class="p-3.5">Daraja</th>
                    <th class="p-3.5">Dars kunlari</th>
                    <th class="p-3.5">Dars vaqti</th>
                    <th class="p-3.5">Sana</th>
                    <th class="p-3.5">Holati</th>
                    <th class="p-3.5 text-right">Amallar</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${
                    paginated.length === 0
                      ? `<tr><td colspan="11" class="p-8 text-center text-slate-400">O‘quvchilar topilmadi.</td></tr>`
                      : paginated
                          .map(
                            (st, i) => `
                        <tr class="hover:bg-slate-50">
                          <td class="p-3.5 font-semibold">${(state.currentPage - 1) * state.pageSize + i + 1}</td>
                          <td class="p-3.5 font-bold text-[#0B192C]">${escapeHtml(st.first_name)}</td>
                          <td class="p-3.5">${escapeHtml(st.last_name)}</td>
                          <td class="p-3.5 font-mono text-xs">${escapeHtml(st.phone)}</td>
                          <td class="p-3.5 font-medium">${escapeHtml(st.teacher_name)}</td>
                          <td class="p-3.5"><span class="px-2.5 py-1 rounded-lg bg-[#0B192C]/10 text-[#0B192C] text-xs font-bold">${escapeHtml(st.level)}</span></td>
                          <td class="p-3.5 text-xs">${escapeHtml(st.days_group)}</td>
                          <td class="p-3.5 text-xs font-bold">${escapeHtml(st.time_slot)}</td>
                          <td class="p-3.5 text-xs text-slate-500">${new Date(st.created_at).toLocaleDateString('uz-UZ')}</td>
                          <td class="p-3.5"><span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">${escapeHtml(st.status)}</span></td>
                          <td class="p-3.5 text-right whitespace-nowrap space-x-1">
                            <button onclick="state.editingStudentId='${st.id}'; render();" class="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50" title="Tahrirlash">
                              <i data-lucide="edit" class="w-4 h-4"></i>
                            </button>
                            <button onclick="state.confirmAction={id:'${st.id}',name:'${escapeHtml(st.first_name)} ${escapeHtml(st.last_name)}'}; render();" class="p-1.5 rounded-lg text-red-600 hover:bg-red-50" title="O‘chirish">
                              <i data-lucide="trash-2" class="w-4 h-4"></i>
                            </button>
                          </td>
                        </tr>
                      `
                          )
                          .join('')
                  }
                </tbody>
              </table>
            </div>

            <div class="flex items-center justify-between text-sm text-slate-600">
              <span>Jami: <strong>${filtered.length}</strong> ta o‘quvchi</span>
              <div class="flex items-center gap-2">
                <button ${state.currentPage === 1 ? 'disabled' : ''} onclick="state.currentPage--; render();" class="px-3 py-1.5 rounded-lg border bg-white disabled:opacity-40 font-bold">Oldingi</button>
                <span class="font-bold">${state.currentPage} / ${totalPages}</span>
                <button ${state.currentPage === totalPages ? 'disabled' : ''} onclick="state.currentPage++; render();" class="px-3 py-1.5 rounded-lg border bg-white disabled:opacity-40 font-bold">Keyingi</button>
              </div>
            </div>
          </div>
        `;
      } else if (state.adminTab === 'applications') {
        const list = state.appSubTab === 'Yangi' ? newApps : rejectedApps;
        tabHtml = `
          <div class="space-y-5 fade-in">
            <div class="flex gap-3">
              <button onclick="state.appSubTab='Yangi'; render();" class="px-4 py-2 rounded-xl text-sm font-bold transition ${state.appSubTab === 'Yangi' ? 'bg-[#0B192C] text-white' : 'bg-white border text-slate-600'}">
                Yangi arizalar (${newApps.length})
              </button>
              <button onclick="state.appSubTab='Rad etildi'; render();" class="px-4 py-2 rounded-xl text-sm font-bold transition ${state.appSubTab === 'Rad etildi' ? 'bg-red-600 text-white' : 'bg-white border text-slate-600'}">
                Rad etilganlar (${rejectedApps.length})
              </button>
            </div>

            <div class="grid md:grid-cols-2 gap-4">
              ${
                list.length === 0
                  ? `<div class="col-span-2 bg-white p-10 rounded-2xl border text-center text-slate-400">Ushbu bo‘limda arizalar yo‘q.</div>`
                  : list
                      .map(
                        (app) => `
                    <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                      <div class="flex justify-between items-start">
                        <div>
                          <h4 class="font-bold text-lg text-[#0B192C]">${escapeHtml(app.first_name)} ${escapeHtml(app.last_name)}</h4>
                          <p class="text-sm font-mono text-slate-600">${escapeHtml(app.phone)}</p>
                        </div>
                        <span class="px-3 py-1 rounded-full text-xs font-bold ${app.status === 'Yangi' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-700'}">${escapeHtml(app.status)}</span>
                      </div>
                      <div class="text-xs space-y-1.5 bg-[#F4F6F9] p-3.5 rounded-xl">
                        <div><strong>Ustoz:</strong> ${escapeHtml(app.teacher_name)}</div>
                        <div><strong>Daraja:</strong> ${escapeHtml(app.level)}</div>
                        <div><strong>Dars kunlari:</strong> ${escapeHtml(app.days_group)}</div>
                        <div><strong>Dars vaqti:</strong> ${escapeHtml(app.time_slot)}</div>
                      </div>
                      <div class="flex flex-wrap gap-2">
                        <button onclick="state.students = state.students.map(x => x.id === '${app.id}' ? {...x, status:'Qabul qilindi'} : x); persistAll(); showToast('O‘quvchi qabul qilindi!');" class="flex-1 py-2 px-3 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700">
                          Qabul qilish
                        </button>
                        ${
                          app.status === 'Yangi'
                            ? `<button onclick="state.students = state.students.map(x => x.id === '${app.id}' ? {...x, status:'Rad etildi'} : x); persistAll(); showToast('Ariza rad etildi');" class="flex-1 py-2 px-3 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700">
                                Rad etish
                              </button>`
                            : ''
                        }
                        <button onclick="state.editingStudentId='${app.id}'; render();" class="p-2 rounded-xl border hover:bg-slate-50 text-slate-700" title="Tahrirlash">
                          <i data-lucide="edit" class="w-4 h-4"></i>
                        </button>
                        <button onclick="state.confirmAction={id:'${app.id}',name:'ushbu ariza'}; render();" class="p-2 rounded-xl border hover:bg-red-50 text-red-600" title="O‘chirish">
                          <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                      </div>
                    </div>
                  `
                      )
                      .join('')
              }
            </div>
          </div>
        `;
      } else if (state.adminTab === 'teachers') {
        tabHtml = `
          <div class="space-y-5 fade-in">
            <div class="flex justify-between items-center">
              <h3 class="text-lg font-bold text-[#0B192C]">Ustozlarni boshqarish</h3>
              <button onclick="state.addingTeacher=true; render();" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B192C] text-white text-sm font-bold hover:bg-[#1E3E62]">
                <i data-lucide="plus" class="w-4 h-4 text-[#D4AF37]"></i> Yangi ustoz qo‘shish
              </button>
            </div>
            <div class="grid md:grid-cols-2 gap-5">
              ${state.teachers
                .map(
                  (t) => `
                <div class="bg-white p-5 rounded-2xl border border-slate-200 flex items-start gap-4 shadow-sm">
                  <img src="${escapeHtml(t.photo_url)}" alt="${escapeHtml(t.first_name)}" class="w-20 h-20 rounded-2xl object-cover object-top shrink-0" />
                  <div class="flex-1 space-y-1.5">
                    <div class="flex items-center gap-2 flex-wrap">
                      <h4 class="font-bold text-[#0B192C] text-lg">${escapeHtml(t.first_name)} ${escapeHtml(t.last_name || '')}</h4>
                      <span class="px-2.5 py-0.5 rounded-md bg-[#D4AF37]/25 text-[#0B192C] text-xs font-extrabold">${escapeHtml(t.topik_level || '')}</span>
                    </div>
                    <p class="text-xs text-slate-500">Tajriba: <strong>${escapeHtml(t.experience)}</strong> | Koreyaga yuborgan: <strong>${t.sent_students}+</strong> | O‘quvchilari: <strong>${t.current_students}+</strong></p>
                    <p class="text-xs text-slate-600">${escapeHtml(t.bio || '')}</p>
                    <div class="flex gap-2 pt-2">
                      <button onclick="state.editingTeacherId='${t.id}'; render();" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold">Tahrirlash</button>
                      <button onclick="state.teachers = state.teachers.filter(x => x.id !== '${t.id}'); persistAll(); showToast('Ustoz o‘chirildi');" class="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold">O‘chirish</button>
                    </div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `;
      } else if (state.adminTab === 'schedule') {
        tabHtml = `
          <div class="space-y-6 fade-in">
            ${state.teachers
              .map((t) => {
                const full = `${t.first_name} ${t.last_name || ''}`.trim();
                const list = accepted.filter((s) =>
                  s.teacher_name.toLowerCase().includes(t.first_name.toLowerCase())
                );
                return `
                  <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                    <div class="bg-[#0B192C] text-white px-6 py-4 flex justify-between items-center">
                      <h4 class="font-bold text-lg">${escapeHtml(full)} (${escapeHtml(t.topik_level || '')}) — Dars jadvali</h4>
                      <span class="text-xs bg-[#D4AF37] text-[#0B192C] px-3 py-1 rounded-full font-extrabold">${list.length} ta o‘quvchi</span>
                    </div>
                    <div class="overflow-x-auto">
                      <table class="w-full text-left text-sm">
                        <thead class="bg-slate-50 border-b">
                          <tr>
                            <th class="p-3.5">O‘quvchi</th>
                            <th class="p-3.5">Telefon</th>
                            <th class="p-3.5">Daraja</th>
                            <th class="p-3.5">Dars kunlari</th>
                            <th class="p-3.5">Dars vaqti</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y">
                          ${
                            list.length === 0
                              ? `<tr><td colspan="5" class="p-6 text-center text-slate-400">Hozircha o‘quvchilar biriktirilmagan.</td></tr>`
                              : list
                                  .map(
                                    (s) => `
                                <tr>
                                  <td class="p-3.5 font-bold">${escapeHtml(s.first_name)} ${escapeHtml(s.last_name)}</td>
                                  <td class="p-3.5 font-mono text-xs">${escapeHtml(s.phone)}</td>
                                  <td class="p-3.5 font-semibold">${escapeHtml(s.level)}</td>
                                  <td class="p-3.5">${escapeHtml(s.days_group)}</td>
                                  <td class="p-3.5 font-extrabold text-[#0B192C]">${escapeHtml(s.time_slot)}</td>
                                </tr>
                              `
                                  )
                                  .join('')
                          }
                        </tbody>
                      </table>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        `;
      } else if (state.adminTab === 'settings') {
        tabHtml = `
          <div class="space-y-6 max-w-4xl fade-in">
            <form onsubmit="saveSettingsFromForm(event)" class="bg-white p-6 rounded-2xl border border-slate-200 space-y-5 shadow-sm">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <h3 class="text-lg font-bold text-[#0B192C]">Sayt ma’lumotlarini tahrirlash</h3>
                <button type="button" onclick="state.addInfoOpen=true; render();" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D4AF37] text-[#0B192C] text-xs font-extrabold hover:bg-amber-400">
                  <i data-lucide="plus" class="w-4 h-4"></i> Yangi ma’lumot qo‘shish
                </button>
              </div>
              <div class="grid sm:grid-cols-2 gap-4">
                <div class="sm:col-span-2">
                  <label class="block text-xs font-bold text-slate-600 mb-1">Sayt shiori</label>
                  <input id="setSlogan" value="${escapeHtml(state.settings.slogan)}" class="w-full p-3 border rounded-xl text-sm" />
                </div>
                <div class="sm:col-span-2">
                  <label class="block text-xs font-bold text-slate-600 mb-1">Qo‘shimcha matn</label>
                  <input id="setSubSlogan" value="${escapeHtml(state.settings.sub_slogan)}" class="w-full p-3 border rounded-xl text-sm" />
                </div>
                <div class="sm:col-span-2">
                  <label class="block text-xs font-bold text-slate-600 mb-1">O‘quv markazi haqida</label>
                  <textarea id="setAbout" rows="3" class="w-full p-3 border rounded-xl text-sm">${escapeHtml(state.settings.about_text)}</textarea>
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 mb-1">Tajriba statistikasi</label>
                  <input id="setStatYears" value="${escapeHtml(state.settings.stat_years)}" class="w-full p-2.5 border rounded-xl text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 mb-1">Koreyaga yuborilganlar</label>
                  <input id="setStatSent" value="${escapeHtml(state.settings.stat_sent)}" class="w-full p-2.5 border rounded-xl text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 mb-1">Hozirgi o‘quvchilar</label>
                  <input id="setStatCurrent" value="${escapeHtml(state.settings.stat_current)}" class="w-full p-2.5 border rounded-xl text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 mb-1">Ustozlar soni</label>
                  <input id="setStatTeachers" value="${escapeHtml(state.settings.stat_teachers)}" class="w-full p-2.5 border rounded-xl text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 mb-1">Manzil</label>
                  <input id="setAddress" value="${escapeHtml(state.settings.address)}" class="w-full p-2.5 border rounded-xl text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 mb-1">Reception telefon raqami</label>
                  <input id="setPhone" value="${escapeHtml(state.settings.phone)}" class="w-full p-2.5 border rounded-xl text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 mb-1">Telegram havolasi</label>
                  <input id="setTelegram" value="${escapeHtml(state.settings.telegram_url)}" class="w-full p-2.5 border rounded-xl text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 mb-1">Instagram havolasi</label>
                  <input id="setInstagram" value="${escapeHtml(state.settings.instagram_url)}" class="w-full p-2.5 border rounded-xl text-sm" />
                </div>
              </div>
              <button type="submit" class="px-6 py-3 rounded-xl bg-[#0B192C] text-white font-bold text-sm hover:bg-[#1E3E62]">
                O‘zgarishlarni saqlash
              </button>
            </form>

            <div class="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 shadow-sm">
              <div class="flex items-center justify-between">
                <h4 class="font-bold text-[#0B192C]">Saytdagi qo‘shimcha ma’lumot bloklari</h4>
                <button onclick="state.addInfoOpen=true; render();" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B192C] text-white text-xs font-bold">
                  <i data-lucide="plus" class="w-4 h-4 text-[#D4AF37]"></i> Yangi ma’lumot qo‘shish
                </button>
              </div>
              <div class="grid sm:grid-cols-2 gap-4">
                ${(state.settings.extra_blocks || [])
                  .map(
                    (blk) => `
                  <div class="p-4 rounded-xl bg-[#F4F6F9] border border-slate-200 space-y-2">
                    <div class="font-bold text-[#0B192C] text-sm">${escapeHtml(blk.title)}</div>
                    <p class="text-xs text-slate-600">${escapeHtml(blk.description)}</p>
                    <div class="flex gap-3 pt-1">
                      <button onclick="state.editingInfoId='${blk.id}'; render();" class="text-xs font-bold text-blue-600 hover:underline">Tahrirlash</button>
                      <button onclick="state.settings.extra_blocks = state.settings.extra_blocks.filter(x => x.id !== '${blk.id}'); persistAll(); showToast('Blok o‘chirildi');" class="text-xs font-bold text-red-600 hover:underline">O‘chirish</button>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        `;
      }

      // Modals inside Admin
      let adminModalsHtml = '';

      if (state.addInfoOpen) {
        adminModalsHtml += `
          <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm">
            <form onsubmit="saveNewInfoBlock(event)" class="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
              <div class="flex items-center justify-between">
                <h4 class="font-extrabold text-lg text-[#0B192C]">Yangi ma’lumot qo‘shish</h4>
                <button type="button" onclick="state.addInfoOpen=false; render();" class="p-1.5 rounded-lg hover:bg-slate-100"><i data-lucide="x" class="w-5 h-5"></i></button>
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Sarlavha *</label>
                <input id="newInfoTitle" required placeholder="Masalan: Yozgi intensiv TOPIK kursi" class="w-full p-3 border rounded-xl text-sm" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Batafsil matn *</label>
                <textarea id="newInfoDesc" required rows="3" placeholder="Ma'lumot matnini kiriting..." class="w-full p-3 border rounded-xl text-sm"></textarea>
              </div>
              <div class="flex justify-end gap-2">
                <button type="button" onclick="state.addInfoOpen=false; render();" class="px-4 py-2 border rounded-xl text-sm font-semibold">Bekor qilish</button>
                <button type="submit" class="px-5 py-2.5 bg-[#0B192C] text-white rounded-xl text-sm font-bold">Qo‘shish</button>
              </div>
            </form>
          </div>
        `;
      }

      if (state.editingInfoId) {
        const blk = (state.settings.extra_blocks || []).find((b) => b.id === state.editingInfoId);
        if (blk) {
          adminModalsHtml += `
            <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65">
              <form onsubmit="saveEditedInfoBlock(event)" class="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
                <h4 class="font-extrabold text-lg text-[#0B192C]">Ma’lumotni tahrirlash</h4>
                <input id="editInfoTitle" required value="${escapeHtml(blk.title)}" class="w-full p-3 border rounded-xl text-sm" />
                <textarea id="editInfoDesc" required rows="3" class="w-full p-3 border rounded-xl text-sm">${escapeHtml(blk.description)}</textarea>
                <div class="flex justify-end gap-2">
                  <button type="button" onclick="state.editingInfoId=null; render();" class="px-4 py-2 border rounded-xl text-sm">Yopish</button>
                  <button type="submit" class="px-5 py-2 bg-[#0B192C] text-white rounded-xl text-sm font-bold">Saqlash</button>
                </div>
              </form>
            </div>
          `;
        }
      }

      if (state.editingStudentId) {
        const st = state.students.find((x) => x.id === state.editingStudentId);
        if (st) {
          adminModalsHtml += `
            <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65">
              <form onsubmit="saveStudentEdit(event)" class="bg-white p-6 rounded-3xl max-w-md w-full space-y-3 shadow-2xl">
                <h4 class="font-bold text-lg text-[#0B192C]">O‘quvchi / Ariza ma’lumotlarini tahrirlash</h4>
                <input id="editStFirst" required value="${escapeHtml(st.first_name)}" class="w-full p-2.5 border rounded-xl text-sm" placeholder="Ism" />
                <input id="editStLast" required value="${escapeHtml(st.last_name)}" class="w-full p-2.5 border rounded-xl text-sm" placeholder="Familiya" />
                <input id="editStPhone" required value="${escapeHtml(st.phone)}" class="w-full p-2.5 border rounded-xl text-sm" placeholder="Telefon" />
                <select id="editStTeacher" class="w-full p-2.5 border rounded-xl text-sm">
                  ${state.teachers
                    .map((t) => {
                      const f = `${t.first_name} ${t.last_name || ''}`.trim();
                      return `<option value="${escapeHtml(f)}" ${st.teacher_name === f ? 'selected' : ''}>${escapeHtml(f)}</option>`;
                    })
                    .join('')}
                </select>
                <input id="editStLevel" value="${escapeHtml(st.level)}" class="w-full p-2.5 border rounded-xl text-sm" placeholder="Daraja" />
                <select id="editStDays" class="w-full p-2.5 border rounded-xl text-sm">
                  ${DAYS_GROUPS.map(
                    (g) => `<option value="${g.days}" ${st.days_group === g.days ? 'selected' : ''}>${g.days}</option>`
                  ).join('')}
                </select>
                <select id="editStTime" class="w-full p-2.5 border rounded-xl text-sm">
                  ${TIME_SLOTS.map(
                    (ts) => `<option value="${ts.time}" ${st.time_slot === ts.time ? 'selected' : ''}>${ts.time}</option>`
                  ).join('')}
                </select>
                <div class="flex justify-end gap-2 pt-2">
                  <button type="button" onclick="state.editingStudentId=null; render();" class="px-4 py-2 border rounded-xl text-sm">Bekor qilish</button>
                  <button type="submit" class="px-5 py-2 bg-[#0B192C] text-white rounded-xl text-sm font-bold">Saqlash</button>
                </div>
              </form>
            </div>
          `;
        }
      }

      if (state.addingTeacher || state.editingTeacherId) {
        const tc = state.addingTeacher
          ? {
              first_name: '',
              last_name: '',
              topik_level: 'TOPIK 5',
              experience: '',
              sent_students: 0,
              current_students: 0,
              bio: '',
              photo_url:
                'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80'
            }
          : state.teachers.find((x) => x.id === state.editingTeacherId);

        if (tc) {
          adminModalsHtml += `
            <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65">
              <form onsubmit="saveTeacherForm(event)" class="bg-white p-6 rounded-3xl max-w-md w-full space-y-3 shadow-2xl">
                <h4 class="font-bold text-lg text-[#0B192C]">${state.addingTeacher ? 'Yangi ustoz qo‘shish' : 'Ustozni tahrirlash'}</h4>
                <input id="editTcFirst" required value="${escapeHtml(tc.first_name)}" placeholder="Ismi" class="w-full p-2.5 border rounded-xl text-sm" />
                <input id="editTcLast" value="${escapeHtml(tc.last_name || '')}" placeholder="Familiyasi" class="w-full p-2.5 border rounded-xl text-sm" />
                <input id="editTcTopik" required value="${escapeHtml(tc.topik_level || '')}" placeholder="TOPIK darajasi (TOPIK 5 / TOPIK 4)" class="w-full p-2.5 border rounded-xl text-sm" />
                <input id="editTcExp" required value="${escapeHtml(tc.experience)}" placeholder="Tajribasi (masalan: 5 yil)" class="w-full p-2.5 border rounded-xl text-sm" />
                <div class="grid grid-cols-2 gap-2">
                  <div>
                    <label class="text-[11px] font-bold text-slate-500">Koreyaga yuborgan</label>
                    <input id="editTcSent" type="number" value="${tc.sent_students}" class="w-full p-2.5 border rounded-xl text-sm" />
                  </div>
                  <div>
                    <label class="text-[11px] font-bold text-slate-500">Hozirgi o‘quvchilar</label>
                    <input id="editTcCurr" type="number" value="${tc.current_students}" class="w-full p-2.5 border rounded-xl text-sm" />
                  </div>
                </div>
                <textarea id="editTcBio" rows="2" placeholder="Tavsif" class="w-full p-2.5 border rounded-xl text-sm">${escapeHtml(tc.bio || '')}</textarea>
                <input id="editTcPhoto" required value="${escapeHtml(tc.photo_url)}" placeholder="Rasm URL manzili" class="w-full p-2.5 border rounded-xl text-sm" />
                <div class="flex justify-end gap-2 pt-2">
                  <button type="button" onclick="state.addingTeacher=false; state.editingTeacherId=null; render();" class="px-4 py-2 border rounded-xl text-sm">Bekor qilish</button>
                  <button type="submit" class="px-5 py-2 bg-[#0B192C] text-white rounded-xl text-sm font-bold">Saqlash</button>
                </div>
              </form>
            </div>
          `;
        }
      }

      if (state.confirmAction) {
        adminModalsHtml += `
          <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65">
            <div class="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl text-center">
              <h4 class="font-bold text-lg text-[#0B192C]">O‘chirishni tasdiqlaysizmi?</h4>
              <p class="text-sm text-slate-600"><strong>${escapeHtml(state.confirmAction.name)}</strong> bazadan o‘chiriladi.</p>
              <div class="flex gap-3 pt-2">
                <button onclick="state.confirmAction=null; render();" class="flex-1 py-2.5 rounded-xl border text-sm font-bold">Bekor qilish</button>
                <button onclick="state.students = state.students.filter(s => s.id !== '${state.confirmAction.id}'); state.confirmAction=null; persistAll(); showToast('Ma’lumot o‘chirildi');" class="flex-1 py-2.5 rounded-xl bg-red-600 text-white text-sm font-bold">O‘chirish</button>
              </div>
            </div>
          </div>
        `;
      }

      return `
        <div class="min-h-screen bg-[#F4F6F9] flex flex-col">
          ${
            state.toastMessage
              ? `<div class="fixed bottom-5 right-5 z-50 bg-[#0B192C] text-[#D4AF37] px-5 py-3 rounded-2xl shadow-2xl border border-[#D4AF37]/40 text-sm font-bold fade-in">${escapeHtml(state.toastMessage)}</div>`
              : ''
          }
          <header class="bg-[#0B192C] text-white px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4 shadow-xl sticky top-0 z-40">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-white/10 border border-[#D4AF37]/50 flex items-center justify-center">
                <i data-lucide="graduation-cap" class="w-6 h-6 text-[#D4AF37]"></i>
              </div>
              <div>
                <span class="font-extrabold text-lg block leading-none">TOPIK <span class="text-[#D4AF37]">CENTR</span> — CRM</span>
                <span class="text-[11px] text-slate-300">Admin: Mubina</span>
              </div>
            </div>

            <div class="flex items-center gap-3">
              <button onclick="state.addInfoOpen=true; render();" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#D4AF37] text-[#0B192C] font-extrabold text-xs sm:text-sm hover:bg-amber-400 transition shadow">
                <i data-lucide="plus" class="w-4 h-4"></i> Yangi ma’lumot qo‘shish
              </button>
              <button onclick="state.adminTab='applications'; state.appSubTab='Yangi'; render();" class="relative p-2.5 rounded-xl bg-white/10 hover:bg-white/20" title="Yangi arizalar">
                <i data-lucide="bell" class="w-5 h-5 text-[#D4AF37]"></i>
                ${newApps.length > 0 ? `<span class="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center">${newApps.length}</span>` : ''}
              </button>
              <button onclick="state.isAdmin=false; render();" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/20 text-red-200 hover:bg-red-600 hover:text-white text-xs sm:text-sm font-bold transition">
                <i data-lucide="log-out" class="w-4 h-4"></i> Chiqish
              </button>
            </div>
          </header>

          <main class="max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 space-y-8 flex-1">
            <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
              <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div class="text-xs font-semibold text-slate-500">Jami o‘quvchilar</div>
                <div class="text-3xl font-extrabold text-[#0B192C] mt-1">${accepted.length}</div>
              </div>
              <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div class="text-xs font-semibold text-slate-500">Temurning o‘quvchilari</div>
                <div class="text-3xl font-extrabold text-[#1E3E62] mt-1">${temurCount}</div>
              </div>
              <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div class="text-xs font-semibold text-slate-500">Mubinaning o‘quvchilari</div>
                <div class="text-3xl font-extrabold text-[#1E3E62] mt-1">${mubinaCount}</div>
              </div>
              <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div class="text-xs font-semibold text-slate-500">Yangi kelgan arizalar</div>
                <div class="text-3xl font-extrabold text-amber-600 mt-1">${newApps.length}</div>
              </div>
              <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm col-span-2 lg:col-span-1">
                <div class="text-xs font-semibold text-slate-500">Qabul qilinganlar</div>
                <div class="text-3xl font-extrabold text-emerald-600 mt-1">${accepted.length}</div>
              </div>
            </div>

            <div class="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
              ${[
                { id: 'students', label: 'O‘quvchilar ro‘yxati', badge: 0 },
                { id: 'applications', label: 'Yangi arizalar', badge: newApps.length },
                { id: 'teachers', label: 'Ustozlarni boshqarish', badge: 0 },
                { id: 'schedule', label: 'Dars jadvali', badge: 0 },
                { id: 'settings', label: 'Sayt ma’lumotlarini tahrirlash', badge: 0 }
              ]
                .map(
                  (t) => `
                <button onclick="state.adminTab='${t.id}'; render();" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition ${state.adminTab === t.id ? 'bg-[#0B192C] text-white shadow' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}">
                  <span>${t.label}</span>
                  ${t.badge > 0 ? `<span class="px-2 py-0.5 rounded-full bg-[#D4AF37] text-[#0B192C] text-xs font-extrabold">${t.badge}</span>` : ''}
                </button>
              `
                )
                .join('')}
            </div>

            ${tabHtml}
          </main>
          ${adminModalsHtml}
        </div>
      `;
    }

    function renderRegistrationModal() {
      if (!state.registerOpen) return '';
      const f = state.regForm;

      let stepBody = '';
      if (state.regSuccess) {
        stepBody = `
          <div class="py-12 text-center space-y-4 fade-in">
            <div class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <i data-lucide="check-circle" class="w-10 h-10"></i>
            </div>
            <h4 class="text-2xl font-extrabold text-[#0B192C]">Arizangiz muvaffaqiyatli yuborildi!</h4>
            <p class="text-slate-600 max-w-md mx-auto text-sm">Tez orada TOPIK CENTR administratorlari siz bilan bog‘lanishadi.</p>
          </div>
        `;
      } else if (state.regStep === 1) {
        stepBody = `
          <div class="space-y-5 fade-in">
            <h4 class="text-xl font-extrabold text-[#0B192C]">1. Ustozni tanlang</h4>
            <div class="grid sm:grid-cols-2 gap-4">
              ${state.teachers
                .map((t) => {
                  const full = `${t.first_name} ${t.last_name || ''}`.trim();
                  return `
                    <button onclick="selectRegTeacher('${t.id}')" class="p-5 rounded-2xl border-2 border-slate-200 hover:border-[#0B192C] bg-[#F4F6F9] text-left transition flex items-center gap-4">
                      <img src="${escapeHtml(t.photo_url)}" alt="${escapeHtml(full)}" class="w-16 h-16 rounded-xl object-cover object-top" />
                      <div>
                        <div class="font-extrabold text-lg text-[#0B192C]">${escapeHtml(full)}</div>
                        <div class="text-xs font-bold text-[#1E3E62]">${escapeHtml(t.topik_level || '')} • ${escapeHtml(t.experience)}</div>
                      </div>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        `;
      } else if (state.regStep === 2) {
        stepBody = `
          <div class="space-y-6 fade-in">
            <h4 class="text-xl font-extrabold text-[#0B192C]">2. Koreys tilini oldin o‘rganganmisiz?</h4>
            <div class="grid sm:grid-cols-2 gap-4">
              <button onclick="chooseStudied(true)" class="p-5 rounded-2xl border-2 font-bold text-left transition ${f.has_studied === true ? 'border-[#D4AF37] bg-[#0B192C] text-white' : 'border-slate-200 hover:border-[#0B192C]'}">
                Ha, oldin o‘qiganman
              </button>
              <button onclick="chooseStudied(false)" class="p-5 rounded-2xl border-2 font-bold text-left transition ${f.has_studied === false ? 'border-[#D4AF37] bg-[#0B192C] text-white' : 'border-slate-200 hover:border-[#0B192C]'}">
                Yo‘q, yangi o‘quvchiman
              </button>
            </div>
            ${
              f.has_studied === true
                ? `
              <div class="space-y-3 pt-2">
                <label class="block text-sm font-bold text-slate-700">Darajangizni tanlang:</label>
                <div class="grid grid-cols-5 gap-2.5">
                  ${LEVELS
                    .map(
                      (lvl) => `
                    <button onclick="state.regForm.level='${lvl}'; render();" class="py-2.5 rounded-xl font-extrabold text-sm border transition ${f.level === lvl ? 'bg-[#D4AF37] text-[#0B192C] border-[#D4AF37]' : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0B192C]'}">${lvl}</button>
                  `
                    )
                    .join('')}
                </div>
                <div class="pt-3 flex justify-end">
                  <button onclick="state.regStep=3; render();" class="px-6 py-2.5 rounded-xl bg-[#0B192C] text-white font-bold">Keyingi</button>
                </div>
              </div>
            `
                : ''
            }
          </div>
        `;
      } else if (state.regStep === 3) {
        stepBody = `
          <div class="space-y-4 fade-in">
            <h4 class="text-xl font-extrabold text-[#0B192C]">3. Shaxsiy ma’lumotlaringiz</h4>
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Ism *</label>
                <input id="regFirstName" type="text" value="${escapeHtml(f.first_name)}" placeholder="Ismingiz" class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B192C] outline-none" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Familiya *</label>
                <input id="regLastName" type="text" value="${escapeHtml(f.last_name)}" placeholder="Familiyangiz" class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B192C] outline-none" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">Telefon raqami *</label>
              <input id="regPhone" type="tel" value="${escapeHtml(f.phone)}" oninput="this.value = formatUzPhone(this.value); state.regForm.phone = this.value;" placeholder="+998 90 123 45 67" class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B192C] outline-none font-mono" />
            </div>
            <div class="pt-3 flex justify-end">
              <button onclick="handleStep3Next()" class="px-6 py-3 rounded-xl bg-[#0B192C] text-white font-bold">Keyingi</button>
            </div>
          </div>
        `;
      } else if (state.regStep === 4) {
        stepBody = `
          <div class="space-y-4 fade-in">
            <h4 class="text-xl font-extrabold text-[#0B192C]">4. Dars kunlarini tanlang</h4>
            <div class="grid sm:grid-cols-2 gap-4">
              ${DAYS_GROUPS
                .map(
                  (g) => `
                <button onclick="state.regForm.days_group='${g.days}'; state.regStep=5; render();" class="p-6 rounded-2xl border-2 text-left transition ${f.days_group === g.days ? 'border-[#D4AF37] bg-[#0B192C] text-white' : 'border-slate-200 hover:border-[#0B192C] bg-[#F4F6F9]'}">
                  <span class="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37] block mb-1">${g.label}</span>
                  <span class="text-lg font-extrabold">${g.days}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        `;
      } else if (state.regStep === 5) {
        stepBody = `
          <div class="space-y-4 fade-in">
            <div>
              <h4 class="text-xl font-extrabold text-[#0B192C]">5. Dars vaqtini tanlang</h4>
              <p class="text-xs text-slate-500 mt-1">Dars davomiyligi 1 soat 30 daqiqa. (12:00 – 14:00 tushlik vaqti)</p>
            </div>
            <div class="grid sm:grid-cols-2 gap-3.5">
              ${TIME_SLOTS
                .map(
                  (slot) => `
                <button onclick="state.regForm.time_slot='${slot.time}'; state.regStep=6; render();" class="p-4 rounded-2xl border-2 text-left transition ${f.time_slot === slot.time ? 'border-[#D4AF37] bg-[#0B192C] text-white' : 'border-slate-200 hover:border-[#0B192C] bg-[#F4F6F9]'}">
                  <div class="text-lg font-extrabold">${slot.time}</div>
                  <div class="text-xs opacity-75 mt-0.5">${slot.shift}</div>
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        `;
      } else if (state.regStep === 6) {
        stepBody = `
          <div class="space-y-5 fade-in">
            <div class="flex items-center justify-between">
              <h4 class="text-xl font-extrabold text-[#0B192C]">6. Ma’lumotlarni tekshiring</h4>
              <button onclick="state.regStep=1; render();" class="text-xs font-bold text-[#1E3E62] hover:underline">Qayta tahrirlash</button>
            </div>
            <div class="bg-[#F4F6F9] rounded-2xl p-5 space-y-2.5 text-sm border border-slate-200">
              <div class="flex justify-between"><span class="text-slate-500">Ustoz:</span><span class="font-bold text-[#0B192C]">${escapeHtml(f.teacher_name)}</span></div>
              <div class="flex justify-between"><span class="text-slate-500">Holati / Daraja:</span><span class="font-bold text-[#0B192C]">${f.has_studied ? `Oldin o‘qigan (${escapeHtml(f.level)})` : 'Yangi o‘quvchi'}</span></div>
              <div class="flex justify-between"><span class="text-slate-500">Ism va Familiya:</span><span class="font-bold text-[#0B192C]">${escapeHtml(f.first_name)} ${escapeHtml(f.last_name)}</span></div>
              <div class="flex justify-between"><span class="text-slate-500">Telefon:</span><span class="font-bold text-[#0B192C]">${escapeHtml(f.phone)}</span></div>
              <div class="flex justify-between"><span class="text-slate-500">Dars kunlari:</span><span class="font-bold text-[#0B192C]">${escapeHtml(f.days_group)}</span></div>
              <div class="flex justify-between"><span class="text-slate-500">Dars vaqti:</span><span class="font-bold text-[#0B192C]">${escapeHtml(f.time_slot)}</span></div>
            </div>
            <button onclick="submitRegistrationForm()" ${state.regSubmitting ? 'disabled' : ''} class="w-full py-4 rounded-2xl bg-[#D4AF37] text-[#0B192C] font-extrabold text-base hover:bg-amber-400 transition shadow-lg disabled:opacity-50">
              ${state.regSubmitting ? 'Yuborilmoqda...' : 'Arizani yuborish'}
            </button>
          </div>
        `;
      }

      return `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B192C]/80 backdrop-blur-sm">
          <div class="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
            <div class="bg-[#0B192C] px-6 py-5 flex items-center justify-between text-white">
              <div>
                <h3 class="text-lg font-extrabold">Kursga ro‘yxatdan o‘tish</h3>
                ${!state.regSuccess ? `<p class="text-xs text-[#D4AF37] mt-0.5 font-semibold">Bosqich ${state.regStep} / 6</p>` : ''}
              </div>
              <button onclick="state.registerOpen=false; render();" class="p-2 rounded-xl hover:bg-white/10"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
            ${!state.regSuccess ? `<div class="w-full h-1.5 bg-slate-100"><div class="h-full bg-[#D4AF37] transition-all duration-300" style="width: ${(state.regStep / 6) * 100}%"></div></div>` : ''}
            <div class="p-6 sm:p-8">
              ${state.regError ? `<div class="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold">${escapeHtml(state.regError)}</div>` : ''}
              ${stepBody}
              ${
                !state.regSuccess && state.regStep > 1
                  ? `<div class="mt-6 pt-4 border-t border-slate-100"><button onclick="state.regStep--; render();" class="text-sm font-bold text-slate-500 hover:text-[#0B192C]">← Oldingi bosqich</button></div>`
                  : ''
              }
            </div>
          </div>
        </div>
      `;
    }

    function renderAdminLoginModal() {
      if (!state.adminLoginOpen) return '';
      return `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B192C]/80 backdrop-blur-md">
          <div class="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-[#D4AF37]/40 fade-in">
            <div class="bg-[#0B192C] p-6 text-white flex items-center justify-between">
              <div class="flex items-center gap-2.5">
                <i data-lucide="shield-check" class="w-6 h-6 text-[#D4AF37]"></i>
                <h3 class="font-extrabold text-lg">Admin Panelga Kirish</h3>
              </div>
              <button onclick="state.adminLoginOpen=false; render();" class="p-1.5 rounded-lg hover:bg-white/10"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
            <form onsubmit="submitAdminLogin(event)" class="p-6 space-y-4">
              ${state.loginError ? `<div class="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-bold border border-red-200">${escapeHtml(state.loginError)}</div>` : ''}
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Login</label>
                <input id="adminLoginUser" type="text" value="${escapeHtml(state.loginUsername)}" placeholder="Mubina" class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B192C] outline-none font-bold" required />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Parol</label>
                <div class="relative">
                  <input id="adminLoginPass" type="${state.showPassword ? 'text' : 'password'}" value="${escapeHtml(state.loginPassword)}" placeholder="••••••••••••" class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B192C] outline-none pr-11" required />
                  <button type="button" onclick="state.loginPassword = document.getElementById('adminLoginPass').value; state.showPassword = !state.showPassword; render();" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B192C] text-xs font-bold">
                    ${state.showPassword ? 'Yashirish' : 'Ko‘rish'}
                  </button>
                </div>
              </div>
              <button type="submit" class="w-full py-3.5 rounded-xl bg-[#0B192C] text-white font-extrabold hover:bg-[#1E3E62] transition">
                Kirish
              </button>
            </form>
          </div>
        </div>
      `;
    }

    function renderPublicSite() {
      const s = state.settings;
      const cleanPhone = (s.phone || '+998901234567').replace(/\s+/g, '');

      return `
        <div class="min-h-screen flex flex-col">
          <!-- HEADER -->
          <header class="fixed top-0 left-0 right-0 z-40 glass-header border-b border-slate-200/70 shadow-sm">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
              <button onclick="openAdminLogin()" title="TOPIK CENTR" class="flex items-center gap-3 text-left group">
                <div class="w-11 h-11 rounded-2xl bg-[#0B192C] flex items-center justify-center border border-[#D4AF37]/60 shadow-md group-hover:scale-105 transition">
                  <i data-lucide="graduation-cap" class="w-6 h-6 text-[#D4AF37]"></i>
                </div>
                <div>
                  <span class="text-xl font-extrabold tracking-tight text-[#0B192C] block leading-none">TOPIK <span class="text-[#D4AF37]">CENTR</span></span>
                  <span class="text-[11px] uppercase tracking-widest text-slate-500 font-semibold">Korean Language Academy</span>
                </div>
              </button>

              <nav class="hidden md:flex items-center gap-8 text-sm font-bold text-slate-700">
                <a href="#home" class="hover:text-[#0B192C] transition">Bosh sahifa</a>
                <a href="#teachers" class="hover:text-[#0B192C] transition">Ustozlar</a>
                <a href="#about" class="hover:text-[#0B192C] transition">Biz haqimizda</a>
                <a href="#courses" class="hover:text-[#0B192C] transition">Kurslar</a>
                <a href="#contact" class="hover:text-[#0B192C] transition">Aloqa</a>
              </nav>

              <div class="hidden md:block">
                <button onclick="openRegistration(null)" class="px-6 py-2.5 rounded-xl bg-[#0B192C] text-white font-bold text-sm hover:bg-[#1E3E62] border border-[#D4AF37]/50 shadow-md transition">
                  Ro‘yxatdan o‘tish
                </button>
              </div>

              <button onclick="state.mobileMenu = !state.mobileMenu; render();" class="md:hidden p-2 rounded-xl text-[#0B192C]">
                <i data-lucide="${state.mobileMenu ? 'x' : 'menu'}" class="w-6 h-6"></i>
              </button>
            </div>

            ${
              state.mobileMenu
                ? `
              <div class="md:hidden bg-white border-t border-slate-100 px-6 py-5 space-y-4 shadow-xl">
                <a href="#home" onclick="state.mobileMenu=false; render();" class="block font-bold text-slate-700">Bosh sahifa</a>
                <a href="#teachers" onclick="state.mobileMenu=false; render();" class="block font-bold text-slate-700">Ustozlar</a>
                <a href="#about" onclick="state.mobileMenu=false; render();" class="block font-bold text-slate-700">Biz haqimizda</a>
                <a href="#courses" onclick="state.mobileMenu=false; render();" class="block font-bold text-slate-700">Kurslar</a>
                <a href="#contact" onclick="state.mobileMenu=false; render();" class="block font-bold text-slate-700">Aloqa</a>
                <button onclick="state.mobileMenu=false; openRegistration(null);" class="w-full py-3 rounded-xl bg-[#0B192C] text-white font-bold">Ro‘yxatdan o‘tish</button>
              </div>
            `
                : ''
            }
          </header>

          <main class="flex-1">
            <!-- HERO SECTION -->
            <section id="home" class="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#0B192C]">
              <div class="absolute inset-0 bg-cover bg-center scale-105 opacity-45" style="background-image: url('https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1920&q=85');"></div>
              <div class="absolute inset-0 bg-gradient-to-r from-[#0B192C] via-[#0B192C]/90 to-[#0B192C]/45"></div>

              <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-12 gap-12 items-center">
                <div class="lg:col-span-8 space-y-8">
                  <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark-card text-[#D4AF37] text-xs sm:text-sm font-bold">
                    <i data-lucide="sparkles" class="w-4 h-4"></i>
                    <span>Janubiy Koreyada ta’lim va xalqaro TOPIK tayyorlov markazi</span>
                  </div>

                  <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                    ${escapeHtml(s.slogan)}
                  </h1>

                  <p class="text-lg sm:text-xl text-slate-200 max-w-2xl leading-relaxed">
                    ${escapeHtml(s.sub_slogan)}
                  </p>

                  <div class="flex flex-col sm:flex-row gap-4 pt-2">
                    <button onclick="openRegistration(null)" class="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#D4AF37] text-[#0B192C] font-extrabold text-base hover:bg-amber-400 transition shadow-lg">
                      <span>Biz bilan o‘qishni boshlash</span>
                      <i data-lucide="arrow-right" class="w-5 h-5"></i>
                    </button>
                    <a href="#teachers" class="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl glass-dark-card text-white font-bold text-base hover:bg-white/20 transition">
                      <i data-lucide="users" class="w-5 h-5 text-[#D4AF37]"></i>
                      <span>Ustozlar bilan tanishish</span>
                    </a>
                  </div>
                </div>

                <div class="lg:col-span-4 hidden lg:block">
                  <div class="p-6 rounded-3xl glass-dark-card text-white space-y-5 shadow-2xl">
                    <img src="https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80" alt="Seul manzarasi" class="w-full h-48 object-cover rounded-2xl" />
                    <div class="space-y-2">
                      <span class="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37]">90 daqiqalik darslar</span>
                      <h3 class="text-xl font-bold">Noldan TOPIK sertifikatigacha</h3>
                      <p class="text-xs text-slate-300 leading-relaxed">Tajribali ustozlar, haftalik sinov imtihonlari va Koreya universitetlariga tayyorlov tizimi.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <!-- O'QUV MARKAZI HAQIDA -->
            <section id="about" class="py-24 bg-[#F4F6F9]">
              <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
                <div class="grid lg:grid-cols-12 gap-12 items-center">
                  <div class="lg:col-span-6 space-y-6">
                    <span class="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37] bg-[#0B192C] px-4 py-1.5 rounded-full">O‘quv markazi haqida</span>
                    <h2 class="text-3xl sm:text-4xl font-extrabold text-[#0B192C] leading-tight">
                      Koreyada ta’lim olish orzuingizni <span class="text-[#1E3E62]">TOPIK CENTR</span> bilan ro‘yobga chiqaring
                    </h2>
                    <p class="text-slate-600 text-base sm:text-lg leading-relaxed">${escapeHtml(s.about_text)}</p>
                    <div class="space-y-3 pt-2">
                      ${[
                        '4 yildan ortiq muvaffaqiyatli ta’lim tajribasi',
                        'Koreys tilini o‘rganish va xalqaro TOPIK imtihoniga tayyorlov',
                        'O‘quvchilarni Janubiy Koreyada ta’lim olishga tayyorlash',
                        'Tajribali ustozlar va 90 daqiqalik qulay dars jadvali'
                      ]
                        .map(
                          (item) => `
                        <div class="flex items-center gap-3">
                          <i data-lucide="check-circle-2" class="w-5 h-5 text-[#D4AF37] shrink-0"></i>
                          <span class="text-slate-700 font-semibold text-sm sm:text-base">${item}</span>
                        </div>
                      `
                        )
                        .join('')}
                    </div>
                  </div>

                  <div class="lg:col-span-6 grid grid-cols-2 gap-5">
                    <div class="bg-white p-6 rounded-3xl shadow-md border border-slate-200/80">
                      <div class="w-12 h-12 rounded-2xl bg-[#0B192C] flex items-center justify-center mb-4"><i data-lucide="award" class="w-6 h-6 text-[#D4AF37]"></i></div>
                      <div class="text-3xl sm:text-4xl font-extrabold text-[#0B192C]">${escapeHtml(s.stat_years)}</div>
                      <div class="text-sm font-medium text-slate-600 mt-1">Faoliyat tajribasi (yil)</div>
                    </div>
                    <div class="bg-white p-6 rounded-3xl shadow-md border border-slate-200/80">
                      <div class="w-12 h-12 rounded-2xl bg-[#0B192C] flex items-center justify-center mb-4"><i data-lucide="plane" class="w-6 h-6 text-[#D4AF37]"></i></div>
                      <div class="text-3xl sm:text-4xl font-extrabold text-[#0B192C]">${escapeHtml(s.stat_sent)}</div>
                      <div class="text-sm font-medium text-slate-600 mt-1">Koreyaga yuborilgan o‘quvchilar</div>
                    </div>
                    <div class="bg-white p-6 rounded-3xl shadow-md border border-slate-200/80">
                      <div class="w-12 h-12 rounded-2xl bg-[#0B192C] flex items-center justify-center mb-4"><i data-lucide="users" class="w-6 h-6 text-[#D4AF37]"></i></div>
                      <div class="text-3xl sm:text-4xl font-extrabold text-[#0B192C]">${escapeHtml(s.stat_current)}</div>
                      <div class="text-sm font-medium text-slate-600 mt-1">Hozirgi o‘quvchilar</div>
                    </div>
                    <div class="bg-white p-6 rounded-3xl shadow-md border border-slate-200/80">
                      <div class="w-12 h-12 rounded-2xl bg-[#0B192C] flex items-center justify-center mb-4"><i data-lucide="book-open" class="w-6 h-6 text-[#D4AF37]"></i></div>
                      <div class="text-3xl sm:text-4xl font-extrabold text-[#0B192C]">${escapeHtml(s.stat_teachers)}</div>
                      <div class="text-sm font-medium text-slate-600 mt-1">Professional ustoz</div>
                    </div>
                  </div>
                </div>

                ${
                  s.extra_blocks && s.extra_blocks.length > 0
                    ? `
                  <div class="grid md:grid-cols-3 gap-6">
                    ${s.extra_blocks
                      .map(
                        (blk) => `
                      <div class="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
                        <div class="w-10 h-10 rounded-xl bg-[#0B192C]/5 flex items-center justify-center text-[#0B192C]">
                          <i data-lucide="star" class="w-5 h-5 text-[#D4AF37]"></i>
                        </div>
                        <h3 class="font-extrabold text-lg text-[#0B192C]">${escapeHtml(blk.title)}</h3>
                        <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(blk.description)}</p>
                      </div>
                    `
                      )
                      .join('')}
                  </div>
                `
                    : ''
                }
              </div>
            </section>

            <!-- USTOZLAR HAQIDA -->
            <section id="teachers" class="py-24 bg-white">
              <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center max-w-2xl mx-auto mb-16 space-y-4">
                  <span class="text-xs font-extrabold uppercase tracking-widest text-[#0B192C] bg-[#D4AF37]/25 px-4 py-1.5 rounded-full">Ustozlar</span>
                  <h2 class="text-3xl sm:text-4xl font-extrabold text-[#0B192C]">Professional ustozlarimiz</h2>
                  <p class="text-slate-600">TOPIK 5 va TOPIK 4 darajali ustozlarimiz bilan koreys tilini samarali o‘rganing.</p>
                </div>

                <div class="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                  ${state.teachers
                    .map((t) => {
                      const full = `${t.first_name} ${t.last_name || ''}`.trim();
                      return `
                        <div class="group rounded-3xl overflow-hidden bg-[#F4F6F9] border border-slate-200/80 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col">
                          <div class="relative h-80 overflow-hidden bg-[#0B192C]">
                            <img src="${escapeHtml(t.photo_url)}" alt="${escapeHtml(full)}" class="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500" />
                            <div class="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/20 to-transparent opacity-90"></div>
                            ${t.topik_level ? `<div class="absolute top-5 right-5 px-4 py-1.5 rounded-full bg-[#D4AF37] text-[#0B192C] font-extrabold text-xs shadow-lg">${escapeHtml(t.topik_level)}</div>` : ''}
                            <div class="absolute bottom-5 left-6 right-6">
                              <span class="inline-block px-3 py-1 rounded-lg bg-white/15 backdrop-blur-md text-[#D4AF37] text-xs font-bold mb-2 border border-white/20">
                                Koreys tili ustozi ${t.topik_level ? `• ${escapeHtml(t.topik_level)}` : ''}
                              </span>
                              <h3 class="text-2xl sm:text-3xl font-extrabold text-white">${escapeHtml(full)}</h3>
                            </div>
                          </div>

                          <div class="p-7 flex-1 flex flex-col justify-between space-y-6">
                            ${t.bio ? `<p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(t.bio)}</p>` : ''}
                            <div class="grid grid-cols-3 gap-3 text-center">
                              <div class="p-3 rounded-2xl bg-white border border-slate-200/70">
                                <div class="font-extrabold text-[#0B192C] text-sm">${escapeHtml(t.experience)}</div>
                                <div class="text-[11px] text-slate-500">Tajribasi</div>
                              </div>
                              <div class="p-3 rounded-2xl bg-white border border-slate-200/70">
                                <div class="font-extrabold text-[#0B192C] text-sm">${t.sent_students}+</div>
                                <div class="text-[11px] text-slate-500">Koreyada</div>
                              </div>
                              <div class="p-3 rounded-2xl bg-white border border-slate-200/70">
                                <div class="font-extrabold text-[#0B192C] text-sm">${t.current_students}+</div>
                                <div class="text-[11px] text-slate-500">O‘quvchisi</div>
                              </div>
                            </div>

                            <button onclick="openRegistration('${t.id}')" class="w-full py-3.5 px-6 rounded-2xl bg-[#0B192C] text-white font-bold flex items-center justify-center gap-2 hover:bg-[#1E3E62] transition shadow-md">
                              <span>Ro‘yxatdan o‘tish</span>
                              <i data-lucide="arrow-up-right" class="w-5 h-5 text-[#D4AF37]"></i>
                            </button>
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            </section>

            <!-- KURSLAR BO'LIMI -->
            <section id="courses" class="py-20 bg-[#0B192C] text-white relative overflow-hidden">
              <div class="absolute inset-0 bg-cover bg-center opacity-15" style="background-image: url('https://images.unsplash.com/photo-1548115184-bc6544d06a58?auto=format&fit=crop&w=1920&q=80');"></div>
              <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div class="text-center max-w-2xl mx-auto space-y-3">
                  <span class="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37]">O‘quv dasturlari</span>
                  <h2 class="text-3xl sm:text-4xl font-extrabold">TOPIK I va TOPIK II bosqichlari</h2>
                </div>
                <div class="grid md:grid-cols-3 gap-6">
                  <div class="p-7 rounded-3xl glass-dark-card space-y-3">
                    <span class="inline-block px-3 py-1 rounded-full bg-[#D4AF37] text-[#0B192C] text-xs font-extrabold">1A — 2B</span>
                    <h3 class="text-xl font-bold">Boshlang‘ich va TOPIK I</h3>
                    <p class="text-sm text-slate-300">Hangul, kundalik nutq va boshlang‘ich grammatika asoslari.</p>
                  </div>
                  <div class="p-7 rounded-3xl glass-dark-card space-y-3">
                    <span class="inline-block px-3 py-1 rounded-full bg-[#D4AF37] text-[#0B192C] text-xs font-extrabold">3A — 4B</span>
                    <h3 class="text-xl font-bold">O‘rta bosqich va Universitet</h3>
                    <p class="text-sm text-slate-300">TOPIK II savollari, Writing esse va Koreya OTMlariga tayyorlov.</p>
                  </div>
                  <div class="p-7 rounded-3xl glass-dark-card space-y-3">
                    <span class="inline-block px-3 py-1 rounded-full bg-[#D4AF37] text-[#0B192C] text-xs font-extrabold">5A — 5B</span>
                    <h3 class="text-xl font-bold">Yuqori daraja va Grant</h3>
                    <p class="text-sm text-slate-300">Akademik koreys tili va yuqori balli TOPIK sertifikati uchun tayyorlov.</p>
                  </div>
                </div>
              </div>
            </section>
          </main>

          <!-- FOOTER -->
          <footer id="contact" class="bg-[#081220] text-white pt-16 pb-8 border-t border-[#D4AF37]/20">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-12 pb-12 border-b border-white/10">
              <div class="space-y-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-[#D4AF37]/40">
                    <i data-lucide="graduation-cap" class="w-6 h-6 text-[#D4AF37]"></i>
                  </div>
                  <span class="text-xl font-extrabold">TOPIK <span class="text-[#D4AF37]">CENTR</span></span>
                </div>
                <p class="text-sm text-slate-300 leading-relaxed">
                  Koreys tilini o‘rganish, TOPIK sertifikatiga erishish va Janubiy Koreyada ta’lim olish uchun ishonchli o‘quv markazi.
                </p>
              </div>

              <div class="space-y-4">
                <h4 class="font-bold text-[#D4AF37] uppercase text-xs tracking-wider">Aloqa ma’lumotlari</h4>
                <div class="space-y-3 text-sm text-slate-300">
                  <div class="flex items-start gap-3">
                    <i data-lucide="map-pin" class="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5"></i>
                    <span>${escapeHtml(s.address)}</span>
                  </div>
                  <a href="tel:${cleanPhone}" class="flex items-center gap-3 hover:text-[#D4AF37] transition font-semibold">
                    <i data-lucide="phone" class="w-5 h-5 text-[#D4AF37] shrink-0"></i>
                    <span>${escapeHtml(s.phone)}</span>
                  </a>
                  <div class="flex items-center gap-3 pt-2">
                    <a href="${escapeHtml(s.telegram_url)}" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-[#D4AF37] hover:text-[#0B192C] transition text-xs font-bold">
                      <i data-lucide="send" class="w-4 h-4"></i> Telegram
                    </a>
                    <a href="${escapeHtml(s.instagram_url)}" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-[#D4AF37] hover:text-[#0B192C] transition text-xs font-bold">
                      <i data-lucide="instagram" class="w-4 h-4"></i> Instagram
                    </a>
                  </div>
                </div>
              </div>

              <div class="space-y-3">
                <h4 class="font-bold text-[#D4AF37] uppercase text-xs tracking-wider">Manzil xaritasi</h4>
                <div class="w-full h-40 rounded-2xl bg-white/5 border border-dashed border-[#D4AF37]/40 flex flex-col items-center justify-center text-center p-4">
                  <i data-lucide="map-pin" class="w-7 h-7 text-[#D4AF37] mb-1"></i>
                  <span class="text-xs text-slate-300 font-semibold">Google Maps xaritasi uchun joy</span>
                  <span class="text-[11px] text-slate-400 mt-1">${escapeHtml(s.address)}</span>
                </div>
              </div>
            </div>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-center text-xs text-slate-400">
              © ${new Date().getFullYear()} TOPIK CENTR. Barcha huquqlar himoyalangan.
            </div>
          </footer>

          ${renderRegistrationModal()}
          ${renderAdminLoginModal()}
        </div>
      `;
    }

    function render() {
      const root = document.getElementById('app');
      root.innerHTML = state.isAdmin ? renderAdminDashboard() : renderPublicSite();

      const expBtn = document.querySelector('[data-export]');
      if (expBtn) {
        const accepted = state.students.filter((s) => s.status === 'Qabul qilindi');
        expBtn.onclick = () => exportStudentsCSV(accepted);
      }

      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

    window.addEventListener('DOMContentLoaded', () => {
      persistAll();
      render();
    });
  
