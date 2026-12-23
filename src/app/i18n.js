// Translations of the new UMS pages. Kinyarwanda is the default; English is available from the top bar.
// NOTE: the Kinyarwanda strings should be reviewed by a native speaker before release.
import { useSyncExternalStore } from 'react';

const rw = {
  app: 'UMS', legacy: 'Paji za kera', logout: 'Sohoka', loading: 'Biratangira...', save: 'Bika', cancel: 'Reka',
  search: 'Shakisha', none: 'Nta makuru ahari', yes: 'Yego', no: 'Oya', back: 'Subira inyuma', error: 'Habaye ikibazo',
  saved: 'Byabitswe neza', required: 'Birakenewe', actions: 'Ibikorwa', status: 'Imimerere', reason: 'Impamvu',
  nav_dashboard: 'Ahabanza', nav_residents: 'Abaturage', nav_leaders: 'Abayobozi', nav_handovers: 'Ihererekanya',
  nav_my_leaders: 'Abayobozi banjye', nav_notifications: 'Amakuru', mark_read: 'Menyesha ko wabisomye', mark_all_read: 'Byose nabisomye', nav_duplicates: 'Indangamuntu zisubiramo',
  my_area: 'Aho nyobora', role: 'Inshingano',
  kpi_residents: 'Abaturage', kpi_unverified: 'Abayobozi batemejwe', kpi_pending: 'Ishyirwaho ritegereje kwemezwa',
  kpi_handovers: 'Ihererekanya rifunguye', kpi_duplicates: 'Indangamuntu zisubiramo',
  resident_no: 'Nomero ya UMS', firstname: 'Izina', lastname: 'Irindi zina', gender: 'Igitsina', male: 'Gabo', female: 'Gore',
  dob: 'Itariki y\'amavuko', nid: 'Indangamuntu', phone: 'Telefoni', email: 'Imeri', relationship: 'Isano',
  household: 'Umuryango', head: 'Umukuru w\'umuryango', insurance: 'Ubwishingizi', village: 'Umudugudu', isibo: 'Isibo',
  house: 'Inzu', category: 'Icyiciro cy\'ubudehe', username: 'Izina ryo kwinjira', password: 'Ijambo ry\'ibanga',
  active: 'Ari mu mudugudu', moved: 'Yimutse', deceased: 'Yitabye Imana',
  register_household: 'Kwandika umuryango mushya', add_member: 'Ongeramo umunyamuryango', members: 'Abagize umuryango',
  child_no_nid: 'Indangamuntu ntiyandikwa ku bana', adult_without_nid: 'Uyu muntu afite imyaka 16+: andika indangamuntu vuba.',
  change_status: 'Hindura imimerere',
  position: 'Umwanya', unit: 'Urwego', verified: 'Yemejwe', unverified: 'Ntaremezwa', pending: 'Ategereje kwemezwa',
  ended: 'Yarangije manda', revoked: 'Yakuweho', rejected: 'Yanzwe', source_legacy: 'Uwari usanzweho',
  appoint: 'Shyiraho umuyobozi', verify: 'Emeza', reject: 'Wanga', end_term: 'Soza manda', note: 'Icyitonderwa',
  verify_note: 'Ibyo wagenzuye (urugero: inyandiko y\'amatora)', since: 'Kuva',
  choose_unit: 'Hitamo urwego', two_person: 'Ishyirwaho ryemezwa n\'undi muyobozi uri hejuru y\'urwo rwego, utari wowe.',
  handover: 'Ihererekanya ry\'ubuyobozi', new_handover: 'Tangira ihererekanya', summary: 'Incamake', open_issues: 'Ibibazo bitarakemuka',
  checklist: 'Ibigomba gukorwa', assets: 'Umutungo uhererekanywa', item: 'Igikorwa', done: 'Byakozwe', quantity: 'Umubare',
  condition: 'Uko bimeze', add_row: 'Ongeraho', submit: 'Ohereza', submitted_frozen: 'Raporo yoherejwe ntishobora guhindurwa.',
  acknowledge: 'Emeza ko wakiriye', remarks: 'Ibitekerezo', successor: 'Uzasimbura',
  h_draft: 'Iracyategurwa', h_submitted: 'Yoherejwe', h_awaiting_acknowledgement: 'Itegereje kwemezwa n\'uwakiriye',
  h_completed: 'Yarangiye', h_cancelled: 'Yahagaritswe',
  my_leaders_intro: 'Aba ni abayobozi bawe. "Yemejwe" bisobanura ko ishyirwaho ryabo ryemejwe n\'urwego rubakuriye.',
  duplicates_intro: 'Indangamuntu imwe yanditswe ku bantu barenze umwe. Nta kintu gihuzwa mu buryo bwikora: suzuma ufate icyemezo.',
  decision: 'Icyemezo', different_people: 'Ni abantu batandukanye', same_person: 'Ni umuntu umwe', data_error: 'Ni ikosa mu kwandika',
  forbidden: 'Ntabwo wemerewe iki gikorwa.',
  nav_resets: 'Gusubiza ijambo ry\'ibanga', reset_intro: 'Abasabye guhindura ijambo ry\'ibanga mu ifasi yawe. Banza urebe ko ari bo koko (indangamuntu, imbonankubone), hanyuma ubahe kode.',
  reset_issue: 'Tanga kode', reset_reissue: 'Tanga indi kode', reset_identity_note: 'Uko wemeje ko ari we (urugero: nabonye indangamuntu)',
  reset_code_for: 'Kode ya', reset_code_note: 'Yihe nyirayo imbonankubone. Imara iminota {m} kandi ikoreshwa rimwe gusa. Ntizongera kugaragara.', reset_hide: 'Hisha',
  reset_requested: 'Igihe yasabiye', reset_requested_status: 'Yasabye', reset_issued: 'Kode yatanzwe',
  change_password: 'Hindura ijambo ry\'ibanga', pw_intro: 'Andika ijambo ry\'ibanga usanzwe ukoresha, hanyuma irishya kabiri.',
  pw_current: 'Ijambo ry\'ibanga usanzwe ukoresha', pw_new: 'Ijambo ry\'ibanga rishya', pw_confirm: 'Ongera wandike irishya',
  pw_rule: 'Nibura inyuguti 8', pw_changed: 'Ijambo ry\'ibanga ryahinduwe. Rizakoreshwa ubutaha winjira.',
};
const en = {
  app: 'UMS', legacy: 'Classic pages', logout: 'Log out', loading: 'Loading...', save: 'Save', cancel: 'Cancel',
  search: 'Search', none: 'Nothing to show', yes: 'Yes', no: 'No', back: 'Back', error: 'Something went wrong',
  saved: 'Saved', required: 'Required', actions: 'Actions', status: 'Status', reason: 'Reason',
  nav_dashboard: 'Dashboard', nav_residents: 'Residents', nav_leaders: 'Leaders', nav_handovers: 'Handovers',
  nav_my_leaders: 'My leaders', nav_notifications: 'Notifications', mark_read: 'Mark as read', mark_all_read: 'Mark all as read', nav_duplicates: 'Duplicate IDs',
  my_area: 'My jurisdiction', role: 'Role',
  kpi_residents: 'Residents', kpi_unverified: 'Unverified leaders', kpi_pending: 'Appointments awaiting verification',
  kpi_handovers: 'Open handovers', kpi_duplicates: 'Duplicate national IDs',
  resident_no: 'UMS number', firstname: 'First name', lastname: 'Last name', gender: 'Gender', male: 'Male', female: 'Female',
  dob: 'Date of birth', nid: 'National ID', phone: 'Phone', email: 'Email', relationship: 'Relationship',
  household: 'Household', head: 'Head of household', insurance: 'Insurance', village: 'Village', isibo: 'Isibo',
  house: 'House', category: 'Ubudehe category', username: 'Username', password: 'Password',
  active: 'Resident', moved: 'Moved away', deceased: 'Deceased',
  register_household: 'Register a household', add_member: 'Add a member', members: 'Household members',
  child_no_nid: 'Children have no national ID', adult_without_nid: 'This person is 16+: record their national ID soon.',
  change_status: 'Change status',
  position: 'Position', unit: 'Unit', verified: 'Verified', unverified: 'Not verified', pending: 'Awaiting verification',
  ended: 'Term ended', revoked: 'Removed', rejected: 'Rejected', source_legacy: 'Existing leader',
  appoint: 'Appoint a leader', verify: 'Verify', reject: 'Reject', end_term: 'End term', note: 'Note',
  verify_note: 'What you checked (e.g. election minutes)', since: 'Since',
  choose_unit: 'Choose a unit', two_person: 'The appointment must be verified by another official above this unit, not by you.',
  handover: 'Leadership handover', new_handover: 'Start a handover', summary: 'Summary', open_issues: 'Open issues',
  checklist: 'Checklist', assets: 'Assets handed over', item: 'Item', done: 'Done', quantity: 'Quantity',
  condition: 'Condition', add_row: 'Add', submit: 'Submit', submitted_frozen: 'A submitted report cannot be changed.',
  acknowledge: 'Acknowledge receipt', remarks: 'Remarks', successor: 'Successor',
  h_draft: 'Draft', h_submitted: 'Submitted', h_awaiting_acknowledgement: 'Awaiting acknowledgement',
  h_completed: 'Completed', h_cancelled: 'Cancelled',
  my_leaders_intro: 'These are your leaders. "Verified" means their appointment was confirmed by the level above them.',
  duplicates_intro: 'The same national ID is recorded for more than one resident. Nothing is merged automatically: review and decide.',
  decision: 'Decision', different_people: 'Different people', same_person: 'Same person', data_error: 'Data entry error',
  forbidden: 'You are not allowed to do this.',
  nav_resets: 'Password resets', reset_intro: 'People in your jurisdiction who asked to reset their password. Check it is really them (ID card, in person), then give them a code.',
  reset_issue: 'Issue code', reset_reissue: 'Issue a new code', reset_identity_note: 'How you confirmed who they are (e.g. saw their ID card)',
  reset_code_for: 'Code for', reset_code_note: 'Give it to the person in person. Valid {m} minutes, single use. It will not be shown again.', reset_hide: 'Hide',
  reset_requested: 'Requested', reset_requested_status: 'Requested', reset_issued: 'Code issued',
  change_password: 'Change password', pw_intro: 'Enter your current password, then the new one twice.',
  pw_current: 'Current password', pw_new: 'New password', pw_confirm: 'Repeat the new password',
  pw_rule: 'At least 8 characters', pw_changed: 'Your password has been changed. Use it the next time you log in.',
};
const DICTS = { rw, en };

let lang = (typeof localStorage !== 'undefined' && localStorage.getItem('ums.lang')) || 'rw';
const listeners = new Set();
export function setLang(l) { lang = l; localStorage.setItem('ums.lang', l); document.documentElement.lang = l; listeners.forEach((f) => f()); }
export const getLang = () => lang;
export function useT() {
  const l = useSyncExternalStore((f) => { listeners.add(f); return () => listeners.delete(f); }, () => lang);
  return (key) => DICTS[l][key] ?? DICTS.en[key] ?? key;
}
