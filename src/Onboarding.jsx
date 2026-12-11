import { useEffect, useState } from 'react';
import { AppFrame, Icon, navigate } from './shared.jsx';
import { supabase } from './supabase.js';
import { defaultServices } from './profileData.js';

export default function OnboardingPage({ user, onComplete, editing = false, onCancel }) {
  const metadata = user?.user_metadata || {};
  const [form, setForm] = useState({
    display_name: metadata.display_name || user?.email?.split('@')[0] || '',
    role: metadata.role || 'Member',
    availability: metadata.availability || 'Available for select collaborations',
    phone: metadata.phone || '',
    location: metadata.location || '',
    portfolio: metadata.portfolio || '',
    bio: metadata.bio || ''
  });
  const [services, setServices] = useState(Array.isArray(metadata.services) && metadata.services.length ? metadata.services : defaultServices);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(metadata.avatar_url || '');
  const [resumeFile, setResumeFile] = useState(null);
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const updateService = (index, field, value) => setServices((current) => current.map((service, serviceIndex) => serviceIndex === index ? { ...service, [field]: value } : service));
  const addService = () => setServices((current) => [...current, { ...defaultServices[0], title: 'New service', category: 'Service', summary: '', detail: '', deliverables: [''] }]);
  const removeService = (index) => setServices((current) => current.filter((_, serviceIndex) => serviceIndex !== index));
  const handleBack = async () => {
    if (editing) {
      (onCancel || (() => navigate('/profile')))();
      return;
    }
    await supabase?.auth.signOut();
    navigate('/login');
  };

  useEffect(() => () => { if (imagePreview.startsWith('blob:')) URL.revokeObjectURL(imagePreview); }, [imagePreview]);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { setError('Choose a JPG, PNG, or WebP profile image.'); return; }
    if (file.size > 5 * 1024 * 1024) { setError('Profile images must be 5 MB or smaller.'); return; }
    setError('');
    if (imagePreview.startsWith('blob:')) URL.revokeObjectURL(imagePreview);
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleResumeChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const allowedExtension = /\.(pdf|doc|docx)$/i.test(file.name);
    if (!allowedTypes.includes(file.type) && !allowedExtension) { setError('Choose a PDF, DOC, or DOCX resume.'); return; }
    if (file.size > 10 * 1024 * 1024) { setError('Resumes must be 10 MB or smaller.'); return; }
    setError('');
    setResumeFile(file);
  };

  const skipOnboarding = async () => {
    if (editing || !supabase) return;
    setError('');
    setLoading(true);
    const { error: skipError } = await supabase.auth.updateUser({ data: { profile_complete: true, onboarding_skipped: true } });
    setLoading(false);
    if (skipError) { setError(skipError.message); return; }
    onComplete();
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.display_name.trim() || !form.role.trim() || !form.location.trim() || !form.bio.trim()) {
      setError('Complete your name, role, location, and introduction to continue.');
      return;
    }
    if (!supabase) { setError('Authentication is not configured for this deployment.'); return; }
    setLoading(true);
    let avatarUrl = metadata.avatar_url || '';
    if (imageFile) {
      const extension = imageFile.name.split('.').pop()?.toLowerCase() || 'jpg';
      const path = `${user.id}/profile-${Date.now()}.${extension}`;
      const { error: uploadError } = await supabase.storage.from('avatars').upload(path, imageFile, { cacheControl: '3600', upsert: true, contentType: imageFile.type });
      if (uploadError) { setLoading(false); setError(`Profile image upload failed: ${uploadError.message}`); return; }
      const { data: publicData } = supabase.storage.from('avatars').getPublicUrl(path);
      avatarUrl = publicData.publicUrl;
    }
    let resumeUrl = metadata.resume_url || '';
    let resumeName = metadata.resume_name || '';
    if (resumeFile) {
      const extension = resumeFile.name.split('.').pop()?.toLowerCase() || 'pdf';
      const path = `${user.id}/resume-${Date.now()}.${extension}`;
      const { error: resumeUploadError } = await supabase.storage.from('resumes').upload(path, resumeFile, { cacheControl: '3600', upsert: true, contentType: resumeFile.type || 'application/octet-stream' });
      if (resumeUploadError) { setLoading(false); setError(`Resume upload failed: ${resumeUploadError.message}`); return; }
      const { data: publicData } = supabase.storage.from('resumes').getPublicUrl(path);
      resumeUrl = publicData.publicUrl;
      resumeName = resumeFile.name;
    }
    const cleanedServices = services.map((service) => ({ ...service, title: service.title.trim(), category: service.category.trim(), price: service.price.trim(), summary: service.summary.trim(), detail: service.detail.trim(), deliverables: service.deliverables.map((item) => item.trim()).filter(Boolean) })).filter((service) => service.title);
    const { error: updateError } = await supabase.auth.updateUser({ data: { ...form, display_name: form.display_name.trim(), services: cleanedServices, avatar_url: avatarUrl, resume_url: resumeUrl, resume_name: resumeName, profile_complete: true } });
    setLoading(false);
    if (updateError) { setError(updateError.message); return; }
    onComplete();
  };

  return (
    <AppFrame current="profile">
    <main className="onboarding-page">
      <section className="onboarding-card">
        <div className="onboarding-heading"><button className="onboarding-back-button" type="button" onClick={handleBack}><Icon name="arrowLeft" size={15} /> {editing ? 'Back to profile' : 'Back to sign in'}</button><span className="login-index">{editing ? 'Edit profile' : 'Profile setup'}</span></div>
        <h1>{editing ? <>Keep your profile<br /><em>up to date</em></> : <>Make your profile<br /><em>easy to trust</em></>}<span className="title-dot">.</span></h1>
        <p className="onboarding-intro">{editing ? 'Update the details people see when they visit your APX.ph profile.' : 'A few clear details help people understand who you are, what you do, and where a useful conversation can begin.'}</p>
        <form className="onboarding-form" onSubmit={submit}>
          <div className="onboarding-image-field"><div className={`onboarding-image-preview ${imagePreview ? 'has-image' : ''}`}>{imagePreview ? <img src={imagePreview} alt="Profile preview" /> : <Icon name="people" size={25} />}</div><div><label className="onboarding-upload-label" htmlFor="profile-image">Profile image<span>JPG, PNG, or WebP · max 5 MB</span></label><input id="profile-image" className="onboarding-file-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImageChange} /><label className="onboarding-upload-button" htmlFor="profile-image">{imageFile || imagePreview ? 'Change image' : 'Upload image'} <Icon name="arrowRight" size={14} /></label></div></div>
          <div className="onboarding-form-grid">
            <label>Identity / full name<input value={form.display_name} onChange={(event) => update('display_name', event.target.value)} required /></label>
            <label>Role or title<input value={form.role} onChange={(event) => update('role', event.target.value)} placeholder="Designer, founder, consultant…" required /></label>
            <label>Email address<input type="email" value={user?.email || ''} readOnly aria-readonly="true" /></label>
            <label>Phone number<input type="tel" value={form.phone} onChange={(event) => update('phone', event.target.value)} placeholder="Optional" /></label>
            <label>Availability status<input value={form.availability} onChange={(event) => update('availability', event.target.value)} placeholder="Available for select collaborations" /></label>
            <label className="onboarding-wide">Location<input value={form.location} onChange={(event) => update('location', event.target.value)} placeholder="City, country" required /></label>
            <label className="onboarding-wide">Portfolio Link<input type="url" value={form.portfolio} onChange={(event) => update('portfolio', event.target.value)} placeholder="https://example.com" /></label>
            <label className="onboarding-wide">About you<textarea rows="4" value={form.bio} onChange={(event) => update('bio', event.target.value)} placeholder="A short introduction for your network" required /></label>
            <div className="onboarding-wide service-editor"><div className="service-editor-heading"><div><span className="onboarding-upload-label">Services<span>Add the offers you want people to see on your profile.</span></span></div><button className="onboarding-upload-button" type="button" onClick={addService}><Icon name="plus" size={14} /> Add service</button></div><div className="service-editor-list">{services.map((service, index) => <fieldset className="service-editor-card" key={`${service.title}-${index}`}><div className="service-editor-card-top"><strong>Service {String(index + 1).padStart(2, '0')}</strong>{services.length > 1 && <button type="button" className="service-remove-button" onClick={() => removeService(index)}>Remove</button>}</div><div className="service-editor-grid"><label>Service name<input value={service.title} onChange={(event) => updateService(index, 'title', event.target.value)} placeholder="e.g. Brand strategy" /></label><label>Category<input value={service.category} onChange={(event) => updateService(index, 'category', event.target.value)} placeholder="Strategy, design, consulting…" /></label><label>Price / rate<input value={service.price} onChange={(event) => updateService(index, 'price', event.target.value)} placeholder="From $250" /></label><label>Short summary<input value={service.summary} onChange={(event) => updateService(index, 'summary', event.target.value)} placeholder="What does this service help with?" /></label><label className="service-editor-wide">Details<textarea rows="3" value={service.detail} onChange={(event) => updateService(index, 'detail', event.target.value)} placeholder="Describe the service and what a client can expect." /></label><label className="service-editor-wide">Deliverables<input value={(service.deliverables || []).join(', ')} onChange={(event) => updateService(index, 'deliverables', event.target.value.split(','))} placeholder="Working session, notes, next steps" /></label></div></fieldset>)}</div></div>
            <div className="onboarding-wide onboarding-resume-field"><div><span className="onboarding-upload-label">Resume<span>PDF, DOC, or DOCX · max 10 MB</span></span>{resumeFile && <span className="onboarding-file-name">{resumeFile.name}</span>}</div><input id="profile-resume" className="onboarding-file-input" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={handleResumeChange} /><label className="onboarding-upload-button" htmlFor="profile-resume">{resumeFile ? 'Change resume' : metadata.resume_name ? 'Replace resume' : 'Upload resume'} <Icon name="arrowRight" size={14} /></label></div>
          </div>
          {error && <p className="login-error" role="alert">{error}</p>}
              <div className="onboarding-actions"><span><Icon name="checkCircle" size={15} /> Your email is {user?.email}</span><div className="onboarding-action-buttons">{!editing && <button className="onboarding-skip-button" type="button" onClick={skipOnboarding} disabled={loading}>Skip for now</button>}{editing && <button className="onboarding-cancel-button" type="button" onClick={onCancel || (() => navigate('/profile'))}>Cancel</button>}<button className="login-submit" type="submit" disabled={loading}>{loading ? 'Saving profile…' : editing ? 'Save changes' : 'Save and continue'} <Icon name="arrowRight" size={16} /></button></div></div>
        </form>
      </section>
    </main>
    </AppFrame>
  );
}
