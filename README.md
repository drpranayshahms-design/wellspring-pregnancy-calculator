# Pregnancy Due Date & Ovulation Calculator (Chrome extension)

A small, free Chrome extension that works out:

- **Pregnancy due date** from the first day of the last period, adjusted for cycle length (Naegele's rule)
- **Fertile window and likely ovulation** for the next three cycles
- **Due date after IVF or frozen embryo transfer** for day 3, day 5 and day 6 embryos, with the usual blood test (beta hCG) day

It runs fully offline. It asks for no browser permissions and sends nothing anywhere: every date you type stays in the popup and is gone when you close it.

All results are estimates. Cycles differ from woman to woman, and only an ultrasound scan read by your doctor can confirm how far along a pregnancy is.

## Install

- From the Chrome Web Store: [Pregnancy Due Date & Ovulation Calculator](https://chromewebstore.google.com/detail/pregnancy-due-date-ovulat/nikhfeckafaeclhdekhkhokficcgdhhl)
- From source: download this repository, open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked** and pick the `extension` folder.

## How the dates are worked out

| Calculator | Formula |
|---|---|
| Due date from last period | last period + 280 days + (cycle length − 28) days |
| Ovulation | next expected period − 14 days |
| Fertile window | 5 days before ovulation to ovulation day |
| Due date after embryo transfer | transfer date + 263 days (day 3), + 261 (day 5), + 260 (day 6) |
| Blood pregnancy test (beta hCG) | transfer date + 13 days |

## Who made this

Built and maintained by [Wellspring IVF & Women's Hospital](https://wellspringivfsurrogacy.com/), a fertility and IVF hospital in Satellite, Ahmedabad, India, led by [Dr. Pranay Shah](https://wellspringivfsurrogacy.com/our-doctors/dr-pranay-shah/).

Wellspring IVF & Women's Hospital
440, Titanium City Center Mall, 100 Feet Rd, near Sachin Tower, Anandnagar, Satellite, Ahmedabad, Gujarat 380015, India
Phone: +91 90999 46050 · Monday to Saturday, 10 am to 4 pm

## Privacy

See [PRIVACY.md](PRIVACY.md). Short version: no data is collected, stored or shared.

## Licence

MIT. See [LICENSE](LICENSE).
