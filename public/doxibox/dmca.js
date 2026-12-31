(() => {
  const form = document.getElementById('dmca-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    const value = (name) => String(fields.get(name) || '').trim();
    const subject = 'DoxiBox copyright notice';
    const message = [
      'Copyright notice',
      '',
      `Full name: ${value('name')}`,
      `Email address: ${value('email')}`,
      `Phone number: ${value('phone') || 'Not provided'}`,
      `Mailing address: ${value('address') || 'Not provided'}`,
      `Company or organization: ${value('company') || 'Not provided'}`,
      `Relationship to the work: ${value('relationship') === 'owner' ? 'Copyright owner' : 'Authorized representative'}`,
      '',
      `Copyrighted work: ${value('work')}`,
      `Original work link: ${value('originalUrl') || 'Not provided'}`,
      '',
      'Reported Doxibox links or Live TV listings:',
      value('reportedUrls'),
      '',
      'Additional details:',
      value('details') || 'Not provided',
      '',
      'I have a good-faith belief that the reported use is not authorized by the copyright owner, its agent, or the law.',
      "I declare under penalty of perjury that the information in this notice is accurate and that I am the copyright owner or authorized to act on the owner's behalf.",
      '',
      `Electronic signature: ${value('signature')}`,
    ].join('\n');
    const url = `mailto:doxibox@navojatech.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    window.location.href = url;
  });
})();
