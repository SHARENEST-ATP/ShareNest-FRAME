import { useCallback, useEffect, useMemo, useState } from 'react'

import AuthScreen from './components/AuthScreen.jsx'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import Icon from './lib/Icon.jsx'

import Modal from './components/modals/Modal.jsx'
import CreateRequestModal from './components/modals/CreateRequestModal.jsx'
import RequestDetailModal from './components/modals/RequestDetailModal.jsx'
import ProfileModal from './components/modals/ProfileModal.jsx'

import HomePage from './pages/HomePage.jsx'
import ExplorePage from './pages/ExplorePage.jsx'
import MyBorrowingPage from './pages/MyBorrowingPage.jsx'
import CommunityPage from './pages/CommunityPage.jsx'
import AdminPage from './pages/AdminPage.jsx'

import useAuth from './hooks/useAuth.js'
import useMode from './hooks/useMode.js'
import useProfile from './hooks/useProfile.js'
import useRequests from './hooks/useRequests.js'

import { DEFAULT_COMMUNITY, EMOJI_BY_CATEGORY, emptyForm } from './constants.js'
import { initialsFrom } from './lib/format.js'

export default function App() {
  const auth = useAuth()
  const [mode, setMode] = useMode()
  const { profile, saving, saveProfile } = useProfile(auth.user)
  const { requests, loans, addRequest, addOffer, cancelRequest, markReturned, resetDemoData } =
    useRequests(auth.session)

  const [demoBypass, setDemoBypass] = useState(false)
  const [page, setPage] = useState('home')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All requests')
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(null)
  const [draft, setDraft] = useState(emptyForm)
  const [liked, setLiked] = useState([])
  const [toast, setToast] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [alertsOpen, setAlertsOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  /* Toasts clear themselves. */
  useEffect(() => {
    if (!toast) return undefined
    const t = setTimeout(() => setToast(''), 3500)
    return () => clearTimeout(t)
  }, [toast])

  const identity = useMemo(() => {
    const user = auth.user
    const meta = user?.user_metadata ?? {}
    const name =
      profile?.full_name ??
      meta.full_name ??
      meta.name ??
      (user?.email ? user.email.split('@')[0] : 'Guest')
    const providerKey = user?.app_metadata?.provider ?? ''
    return {
      name,
      initials: initialsFrom(name),
      email: user?.email ?? '',
      community: profile?.community ?? DEFAULT_COMMUNITY,
      course: profile?.course ?? '',
      provider:
        providerKey === 'google'
          ? 'Signed in with Google'
          : providerKey === 'email'
            ? 'Signed in with an email link'
            : 'Signed in',
    }
  }, [auth.user, profile])

  const visible = useMemo(() => {
    const q = search.toLowerCase()
    return requests.filter((r) => {
      const inCategory = category === 'All requests' || r.category === category
      const hay = `${r.title} ${r.description} ${r.group}`.toLowerCase()
      return inCategory && hay.includes(q)
    })
  }, [requests, search, category])

  const navigate = useCallback((id) => {
    setPage(id)
    setMobileOpen(false)
    setSearch('')
    setCategory('All requests')
  }, [])

  const openCreate = useCallback(() => {
    setModal('create')
    setMobileOpen(false)
  }, [])

  const openDetail = useCallback((request) => {
    setSelected(request)
    setModal('detail')
  }, [])

  const toggleLike = useCallback((id) => {
    setLiked((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))
  }, [])

  const handleSubmitRequest = useCallback(
    (form) => {
      if (!form.title.trim() || !form.description.trim()) {
        setToast('Add an item name and a short description.')
        return
      }
      addRequest({
        id: Date.now(),
        title: form.title,
        category: form.category,
        description: form.description,
        duration: form.duration,
        date: form.date || 'Flexible',
        location: form.location,
        fee: form.fee,
        group: form.group,
        emoji: EMOJI_BY_CATEGORY[form.category] ?? '📦',
        community: identity.community,
        by: 'You',
        avatar: auth.user ? identity.initials : 'YO',
        color: '#cfe1f8',
        status: 'Open',
        offers: 0,
        created: 'Just now',
      })
      setDraft(emptyForm())
      setModal(null)
      setPage('explore')
      setCategory('All requests')
      setSearch('')
      setToast('Your request is live in your community!')
    },
    [addRequest, auth.user, identity],
  )

  const handleSaveProfile = useCallback(
    async (fields) => {
      const result = await saveProfile(fields)
      setToast(result.message)
      if (result.ok) setModal(null)
    },
    [saveProfile],
  )

  const handleSignOut = useCallback(() => {
    setMenuOpen(false)
    setDemoBypass(false)
    auth.signOut()
  }, [auth])

  /* ---- the gate ---- */
  if (!auth.session && !demoBypass) {
    return <AuthScreen auth={auth} onDemo={() => setDemoBypass(true)} />
  }

  const openCount = requests.filter((r) => r.status === 'Open').length

  let body = null
  if (page === 'home') {
    body = (
      <HomePage
        requests={requests}
        liked={liked}
        firstName={auth.user ? identity.name.split(/[\s._-]+/)[0] : 'there'}
        onCreate={openCreate}
        onNavigate={navigate}
        onLike={toggleLike}
        onOpen={openDetail}
      />
    )
  } else if (page === 'explore') {
    body = (
      <ExplorePage
        requests={visible}
        liked={liked}
        search={search}
        onSearch={setSearch}
        category={category}
        onCategory={setCategory}
        onCreate={openCreate}
        onLike={toggleLike}
        onOpen={openDetail}
      />
    )
  } else if (page === 'my') {
    body = (
      <MyBorrowingPage
        requests={requests}
        loans={loans}
        onCreate={openCreate}
        onReturn={(id) => {
          markReturned(id)
          setToast('Return marked complete (demo).')
        }}
        onOpen={openDetail}
      />
    )
  } else if (page === 'community') {
    body = <CommunityPage onCreate={openCreate} />
  } else if (page === 'admin') {
    body = (
      <AdminPage
        requests={requests}
        onApprove={() =>
          setToast('Demo only: approval requires a real backend and administrator permissions.')
        }
      />
    )
  }

  return (
    <div className="app-shell">
      <Sidebar
        page={page}
        onNavigate={navigate}
        openCount={openCount}
        mobileOpen={mobileOpen}
        onCreate={openCreate}
        onReset={() => {
          resetDemoData()
          setToast('Demo data restored.')
        }}
        account={auth.user ? identity : null}
        onSignOut={handleSignOut}
      />

      {mobileOpen ? (
        <div className="mobile-backdrop" onClick={() => setMobileOpen(false)} />
      ) : null}

      <div className="main-area">
        <Topbar
          page={page}
          identity={identity}
          mode={mode}
          onMode={setMode}
          onEditProfile={() => {
            setMenuOpen(false)
            setModal('profile')
          }}
          onSignOut={handleSignOut}
          alertsOpen={alertsOpen}
          onToggleAlerts={() => setAlertsOpen((v) => !v)}
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((v) => !v)}
          onCloseMenu={() => setMenuOpen(false)}
          onOpenMobile={() => setMobileOpen(true)}
        />

        <main className="content">{body}</main>
        <SiteFooter />
      </div>

      {modal === 'create' ? (
        <Modal label="Create request" onClose={() => setModal(null)}>
          <CreateRequestModal
            initial={draft}
            onCancel={(form) => {
              setDraft(form)
              setModal(null)
            }}
            onSubmit={handleSubmitRequest}
          />
        </Modal>
      ) : null}

      {modal === 'detail' ? (
        <Modal label="Request details" onClose={() => setModal(null)}>
          <RequestDetailModal
            request={selected}
            onClose={() => setModal(null)}
            onOffer={() => {
              addOffer(selected.id)
              setModal(null)
              setToast('Offer sent! The requester can now review it.')
            }}
            onCancelRequest={() => {
              cancelRequest(selected.id)
              setModal(null)
              setToast('Request cancelled.')
            }}
          />
        </Modal>
      ) : null}

      {modal === 'profile' ? (
        <Modal label="Edit profile" onClose={() => setModal(null)}>
          <ProfileModal
            identity={identity}
            profile={profile}
            saving={saving}
            onCancel={() => setModal(null)}
            onSave={handleSaveProfile}
          />
        </Modal>
      ) : null}

      {toast ? (
        <div className="toast">
          <Icon name="check-circle-2" size={18} />
          {toast}
        </div>
      ) : null}
    </div>
  )
}
