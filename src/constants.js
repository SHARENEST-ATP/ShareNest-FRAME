/* Shared constants for the ShareNest app. */

export const STORAGE_KEY = 'sharenest_demo_v1'
export const MODE_KEY = 'sharenest_ui_mode'

export const SOCIALS = [
  { id: 'youtube', label: 'YouTube', handle: '@ShareNestFRAME', url: 'https://www.youtube.com/@ShareNestFRAME' },
  { id: 'instagram', label: 'Instagram', handle: '@sharenest.community', url: 'https://www.instagram.com/sharenest.community/' },
]

export const NAV = [
  { id: 'home', label: 'Overview', icon: 'home' },
  { id: 'explore', label: 'Explore requests', icon: 'compass' },
  { id: 'my', label: 'My borrowing', icon: 'handshake' },
  { id: 'community', label: 'My communities', icon: 'users' },
  { id: 'admin', label: 'Community admin', icon: 'shield-check' },
]

export const COMMUNITIES = [
  'University of Colombo',
  'Informatics Institute of Technology',
  'Campus Residences',
  'Workplace / Office',
  'Apartment community',
]

export const DURATIONS = ['1 day', '2 days', '3 days', '1 week', '2 weeks', 'Flexible']

export const GROUPS = [
  'Faculty of Science',
  'Computing Students',
  'Student Societies',
  'Media Society',
  'Sports Club',
]

export const EMOJI_BY_CATEGORY = {
  'Study essentials': '🧮',
  Electronics: '📷',
  'Books & learning': '📚',
  'Sports & outdoors': '🏸',
  'Tools & equipment': '🧰',
}

export const DEFAULT_COMMUNITY = 'University of Colombo'

export function emptyForm() {
  return {
    title: '',
    category: 'Study essentials',
    description: '',
    duration: '1 day',
    date: '',
    location: 'Main library',
    fee: 'Free preferred',
    group: 'Faculty of Science',
  }
}
