import { SendGridEmailProvider } from '@/lib/services/email'

describe('SendGridEmailProvider', () => {
  it('falls back to console when api key missing', async () => {
    delete process.env.SENDGRID_API_KEY
    const provider = new SendGridEmailProvider('k', 'from@example.com')
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const ok = await provider.sendEmail({ to: 'a@b.com', subject: 's', text: 't' })
    expect(ok).toBe(true)
    expect(spy).toHaveBeenCalled()
    spy.mockRestore()
  })
})