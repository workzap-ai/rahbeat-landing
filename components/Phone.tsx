/** The number we call back on, and a field no person sees: only a form-filling robot types in it. */
export function Phone() {
  return (
    <>
      <label>Phone number<input name="phone" type="tel" inputMode="tel" required autoComplete="tel" maxLength={20} pattern="\+?[0-9 \-]{7,19}" title="Digits only, for example 0300 1234567" /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="trap" />
    </>
  );
}
