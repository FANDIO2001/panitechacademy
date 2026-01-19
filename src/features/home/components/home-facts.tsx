'use client'

// Section des faits/statistiques de la page d'accueil

interface HomeFactsProps {
  totalCourses?: number
}

export function HomeFacts({ totalCourses = 0 }: HomeFactsProps) {
  const blockContainerStyle = {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
    justifyContent: 'flex-start',
    color: '#fff',
    padding: '14px',
    borderRadius: '6px',
    minHeight: '110px',
    width: '100%'
  }

  const iconStyle = {
    fontSize: '48px',
    color: '#fff',
    flexShrink: 0,
    minWidth: '48px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '48px'
  }

  const textBoxStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'center'
  }

  const titleStyle = {
    color: '#fff',
    fontSize: '16px',
    fontWeight: 700,
    marginBottom: '6px',
    margin: '0 0 6px 0'
  }

  const descriptionStyle = {
    color: '#fff',
    fontSize: '13px',
    lineHeight: '1.4',
    margin: '0'
  }

  return (
    <section className="home-fact-area">
      <div className="container-fluid">
        <div className="row" style={{ display: 'flex', gap: '20px' }}>
          <div className="col-md-4" style={{ flex: 1, minWidth: '0' }}>
            <div style={blockContainerStyle}>
              <i className="fas fa-bullseye" style={iconStyle}></i>
              <div className="text-box" style={textBoxStyle}>
                <h4 style={titleStyle}>{totalCourses} In-Demand Skills</h4>
                <p style={descriptionStyle}>Our courses focus exclusively on high-demand skills sought by employers, guaranteeing abundant job opportunities upon completion. stay up-to-date with the latest industry skills.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4" style={{ flex: 1, minWidth: '0' }}>
            <div style={blockContainerStyle}>
              <i className="fa fa-check" style={iconStyle}></i>
              <div className="text-box" style={textBoxStyle}>
                <h4 style={titleStyle}>Seasoned Instructors</h4>
                <p style={descriptionStyle}>We are dedicated to delivering top-notch education and support, ensuring our students thrive in the competitive IT landscape. benefit from resume creation and interview preparation.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4" style={{ flex: 1, minWidth: '0' }}>
            <div style={blockContainerStyle}>
              <i className="fa fa-dollar-sign" style={iconStyle}></i>
              <div className="text-box" style={textBoxStyle}>
                <h4 style={titleStyle}>Affordable Options</h4>
                <p style={descriptionStyle}>We believe education should be within reach for all. our affordable tuition and flexible payment plans empower students from diverse backgrounds to pursue their IT career goals.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
