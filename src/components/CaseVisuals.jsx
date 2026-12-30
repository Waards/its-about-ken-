import { PixelIcon } from './PixelArt'

export function AscendVisual() {
  return (
    <>
      <div className="mock-audit" data-gsap-parallax="0.05">
        <div className="mock-audit__bar">
          <span className="mock-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="mock-audit__file">systems_audit.exe</span>
          <span className="mock-audit__live">
            <i aria-hidden="true" /> RESTORED
          </span>
        </div>

        <div className="mock-audit__body">
          <div className="mock-audit__head">
            <div>
              <small>ASCEND CAPITAL · TECH STACK</small>
              <strong>Lead flow monitor</strong>
            </div>
            <span className="mock-audit__plan">90-DAY PLAN</span>
          </div>

          <div className="mock-audit__flow">
            <div className="mock-audit__node">
              <span className="mock-audit__icon">
                <PixelIcon name="code" size={18} />
              </span>
              <div>
                <small>01 / CAPTURE</small>
                <strong>Base44 website</strong>
              </div>
              <span className="mock-audit__ok">
                <PixelIcon name="check" size={12} />
              </span>
            </div>

            <div className="mock-audit__wire" aria-hidden="true">
              <i />
              <span>WEBHOOK</span>
            </div>

            <div className="mock-audit__node mock-audit__node--hot">
              <span className="mock-audit__icon mock-audit__icon--lime">
                <PixelIcon name="database" size={18} />
              </span>
              <div>
                <small>02 / CRM</small>
                <strong>GoHighLevel</strong>
              </div>
              <span className="mock-audit__ok">
                <PixelIcon name="check" size={12} />
              </span>
            </div>

            <div className="mock-audit__wire" aria-hidden="true">
              <i className="mock-audit__wire-dot--delay" />
              <span>2-WAY SYNC</span>
            </div>

            <div className="mock-audit__node">
              <span className="mock-audit__icon">
                <PixelIcon name="bot" size={18} />
              </span>
              <div>
                <small>03 / FOLLOW-UP</small>
                <strong>Kixie + n8n</strong>
              </div>
              <span className="mock-audit__ok">
                <PixelIcon name="check" size={12} />
              </span>
            </div>
          </div>

          <div className="mock-audit__checks">
            <span>
              <i /> SPF · DKIM · DMARC
            </span>
            <span>
              <i /> GA4 · GTM · CLARITY
            </span>
            <span>
              <i /> META PIXEL
            </span>
            <span>
              <i /> DOCS + ROADMAP
            </span>
          </div>
        </div>
      </div>

      <div
        className="mock-sticker mock-sticker--ascend"
        data-gsap-parallax="-0.16"
        aria-hidden="true"
      >
        SYNC
        <br />
        RESTORED
      </div>
    </>
  )
}

export function CiananVisual() {
  const bars = [42, 58, 50, 72, 64, 86, 76, 94]
  return (
    <>
      <div className="mock-cianan" data-gsap-parallax="0.05">
        <div className="mock-cianan__bar">
          <span className="mock-dots mock-dots--light" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="mock-cianan__url">cianan.app / admin</span>
          <span className="mock-cianan__tag">MULTI-ROLE</span>
        </div>

        <div className="mock-cianan__app">
          <aside className="mock-cianan__side">
            <div className="mock-cianan__brand">
              <span>CI</span>ANAN
            </div>
            <span className="is-active">Overview</span>
            <span>HR System</span>
            <span>Stock</span>
            <span>Reports</span>
            <div className="mock-cianan__side-foot">ROLE: ADMIN</div>
          </aside>

          <div className="mock-cianan__main">
            <div className="mock-cianan__head">
              <div>
                <small>ADMIN DASHBOARD · FEB 2026</small>
                <strong>Good morning, team.</strong>
              </div>
              <span className="mock-cianan__badge">ROLE-BASED</span>
            </div>

            <div className="mock-cianan__tiles">
              <div className="mock-tile mock-tile--chart">
                <div className="mock-tile__label">
                  <span>WEIGHTED ATTENDANCE</span>
                  <strong>TRACKED</strong>
                </div>
                <div className="mock-bars" aria-hidden="true">
                  {bars.map((height, index) => (
                    <span
                      key={index}
                      className={index === 5 || index === 7 ? 'is-hot' : ''}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <div className="mock-bars__axis" aria-hidden="true">
                  <span>MON</span>
                  <span>WED</span>
                  <span>FRI</span>
                  <span>SUN</span>
                </div>
              </div>

              <div className="mock-tile mock-tile--stock">
                <div className="mock-tile__label">
                  <span>STOCK MOVEMENT</span>
                  <strong>LIVE</strong>
                </div>
                <div className="mock-stock-row">
                  <span>Inventory tracking</span>
                  <em className="is-ok">IN STOCK</em>
                </div>
                <div className="mock-stock-row">
                  <span>Transactions</span>
                  <em className="is-ok">LOGGED</em>
                </div>
                <div className="mock-stock-row">
                  <span>Receipts</span>
                  <em className="is-warn">READY</em>
                </div>
                <div className="mock-stock-row">
                  <span>Role access</span>
                  <em className="is-ok">ADMIN</em>
                </div>
              </div>
            </div>

            <div className="mock-cianan__foot">
              <span>
                <PixelIcon name="code" size={13} /> PHP / PDO
              </span>
              <span>MySQL</span>
              <span>Chart.js</span>
              <span>Excel export</span>
            </div>
          </div>
        </div>
      </div>

      <div
        className="mock-sticker mock-sticker--cianan"
        data-gsap-parallax="-0.15"
        aria-hidden="true"
      >
        BUILT SOLO
        <span>END-TO-END</span>
      </div>
    </>
  )
}

export function HokalashVisual() {
  return (
    <>
      <div className="mock-shop" data-gsap-parallax="0.04">
        <div className="mock-shop__bar">
          <span className="mock-dots mock-dots--light" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>hokalash.com / glow-ritual</span>
        </div>

        <div className="mock-shop__hero">
          <div className="mock-shop__copy">
            <span className="mock-shop__eyebrow">HOKALASH · SKINCARE</span>
            <strong>
              Glow,
              <br />
              bottled.
            </strong>
            <p>Daily barrier ritual for soft, glassy skin.</p>
            <span className="mock-shop__btn">Shop the ritual →</span>
          </div>

          <div className="mock-shop__product" aria-hidden="true">
            <span className="mock-shop__blob" />
            <div className="mock-bottle">
              <span className="mock-bottle__cap" />
              <span className="mock-bottle__body">
                <i>H</i>
                <small>HOKALASH</small>
                <em>01 / GLOW SERUM</em>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div
        className="mock-flow-card"
        data-gsap-parallax="-0.12"
        aria-hidden="true"
      >
        <div className="mock-flow-card__head">
          <span className="mock-flow-card__dot" /> GHL + n8n WORKFLOW
        </div>
        <div className="mock-flow-step">
          <span>01</span>
          <strong>New lead</strong>
          <em>captured</em>
        </div>
        <div className="mock-flow-step">
          <span>02</span>
          <strong>Nurture</strong>
          <em>AI-assisted</em>
        </div>
        <div className="mock-flow-step">
          <span>03</span>
          <strong>Follow-up</strong>
          <em>scheduled</em>
        </div>
        <div className="mock-flow-card__foot">
          AUTOMATION: ON <i />
        </div>
      </div>
    </>
  )
}
