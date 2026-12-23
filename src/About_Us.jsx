import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from "./Header";
import './index.css';
import Rocket from './assets/Rocket.png';
import ShakeHand from './assets/ShakeHand.png';
import Tree from './assets/Tree.png';
import People from './assets/People.png'
import Earth from './assets/Earth.png'
import More_Group from './assets/pillars-icon/more_group.png'
import More_Edit from './assets/pillars-icon/more_edit.png'
import Team from './assets/pillars-icon/team.png'
import Chad from './assets/ChadChat.jpg'
import Assemble from './assets/Assemble.jpg'
import climate_circle from './assets/climate_circle.png'
import kids_day from './assets/kids_day.png'
import greenify_career from './assets/greenify_career.png'
import gathering from './assets/gathering.png'
import climate_education from './assets/climate_education.png'
import { alignItems, borderColor, borderRadius, boxSizing, display, flexShrink, justifyContent, maxWidth, minHeight } from '@mui/system';
import { BorderStyle } from '@mui/icons-material';

function About_Us() {
    const [count, setCount] = useState(0);

  return (
    <>
    <div className="about-page">
        {/* First Section */}
        <div className="about-intro" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'left', padding: '40px 20px'}}>
          <div className="about-intro-copy" style={{width: '600px', textAlign: 'left'}}>
                <h1 style={{color: '#005232', fontWeight: 'bold'}}>Our Work in Action</h1>
                <h3 style={{color: 'black', fontWeight: 200}}> We bridge the gap between climate awareness and meaningful action through youth-led initiatives
                        that inspire, educate, and mobilize communities for a sustainable future.</h3>
            </div>
        </div>

        {/* Second Section */}
        <div className="about-content" style={{ minHeight: '95vh', display: 'flex', alignItems: 'center', 
            justifyContent: 'normal',  flexDirection: 'column', padding: '40px 20px', 
            backgroundImage: 'linear-gradient(to bottom, #FEEDF0, #FCF9F8)'}}>
            <div className="about-stat-grid" style={{ flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '40px', marginBottom: '40px' }}>
                <div className="about-card" style={{...styles.card, backgroundColor: '#30964D', color: '#FFFFFF'}}>

                    <div style={styles.iconPlaceholder}> 
                      <img 
                        src={Rocket} 
                        alt="Rocket" 
                        style={{ width: '10%', height: 'auto', display: 'block' }}
                        />
                    </div>
                    <h1 style={{...styles.title, textAlign: 'left'}}>20+</h1>
                    
                    <h2 style={{...styles.subtitle, textAlign: 'left'}}>Major Initiatives</h2>
                    
                    <p style={{...styles.bodyText, textAlign: 'left'}}>
                        Covering 5 core themes from environmental education to sustainable innovation.
                    </p>
                </div>

                <div className="about-card" style={styles.card}>
                    <div style={styles.iconPlaceholder}> 
                      <img 
                        src={People} 
                        alt="People" 
                        style={{ width: '10%', height: 'auto', display: 'block' }}
                        />
                    </div>
                    <h1 style={{...styles.title, color: '#006B2D', textAlign: 'left'}}>1,400+</h1>
                    
                    <h2 style={{...styles.subtitle, color: '#191C1C', textAlign: 'left'}}>Youth Engaged</h2>
                    
                    <p style={{...styles.bodyText, textAlign: 'left'}}>
                        Empowering change-makers through
                        workshops, rallies, and summits.
                    </p>
                </div>

                <div className="about-card" style={styles.card}>
                    <div style={styles.iconPlaceholder}> 
                      <img 
                        src={Earth} 
                        alt="Earth" 
                        style={{ width: '10%', height: 'auto', display: 'block' }}
                        />
                    </div>

                    <h1 style={{...styles.title, color: '#006B2D', textAlign: 'left'}}>100+</h1>
                    
                    <h2 style={{...styles.subtitle, color: '#191C1C', textAlign: 'left'}}>Schools</h2>
                    
                    <p style={{...styles.bodyText, textAlign: 'left'}}>
                        Transforming awareness across Thailand
                        and 20+ countries globally.
                    </p>
                </div>
            </div>
        
            <div className="about-detail-grid" style={{ flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'left', gap: '40px' }}>

                <div className="about-detail-card" style={{...styles.card, width: '500px'}}>
                  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '20px', margin: '20px'  }}>
                    <img 
                          src={Tree} 
                          alt="Tree" 
                          style={{ width: '8 %', height: 'auto', display: 'block' }}
                          />
                    <p style={{...styles.bodyText, textAlign: 'left', margin: 0}}>
                        Environmental Actions
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '80px', margin: '20px', alignSelf: 'center' }}>
                      <div style ={{flexDirection: 'column', alignItems: 'center'}}>
                          <h2 style = {{color: '#006B2D', fontWeight: 700, fontSize: '24px'}}>3,000</h2>
                          <p style = {{color: '#3F4A3E', fontWeight: 700, fontSize: '10px'}}>MANGROVES</p>
                        </div>
                      <div style ={{flexDirection: 'column', alignItems: 'center'}}>
                          <h2 style = {{color: '#006B2D', fontWeight: 700, fontSize: '24px'}}>4+</h2>
                          <p style = {{color: '#3F4A3E', fontWeight: 700, fontSize: '10px'}}>UPCYCLING</p>
                        </div>
                      <div style ={{flexDirection: 'column', alignItems: 'center'}}>
                          <h2 style = {{color: '#006B2D', fontWeight: 700, fontSize: '24px'}}>500+</h2>
                          <p style = {{color: '#3F4A3E', fontWeight: 700, fontSize: '10px'}}>KIDS TAUGHT</p>
                        </div>
                  </div>
                </div>

                <div className="about-detail-card" style={{...styles.card, width: '500px'}}>
                  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '20px', margin: '20px'  }}>
                  <img 
                        src={ShakeHand} 
                        alt="ShakeHand" 
                        style={{ width: '6%', height: 'auto', display: 'block' }}
                        />
                    <p style={{...styles.bodyText, textAlign: 'left', margin: 0}}>
                        Strategic Collaborators
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '40px', margin: '10px', alignSelf: 'center' }}>
                      <div style = {styles.transparent_box}><p style = {{fontWeight: 700, fontSize: '12px', color: '#191C1C', letterSpacing: 0, lineHeight: '1.2'}}>UNESCAP</p></div>
                      <div style = {styles.transparent_box}><p style = {{fontWeight: 700, fontSize: '12px', color: '#191C1C', letterSpacing: 0, lineHeight: '1.2'}}>European Union</p></div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '40px', margin: '10px', alignSelf: 'center' }}>
                    <div style = {styles.transparent_box}><p style = {{fontWeight: 700, fontSize: '12px', color: '#191C1C', letterSpacing: 0, lineHeight: '1.2'}}>Sector Experts</p></div>
                      <div style = {styles.transparent_box}><p style = {{fontWeight: 700, fontSize: '12px', color: '#191C1C', letterSpacing: 0, lineHeight: '1.2'}}>BKK Governor</p></div>
                    
                  </div>
                </div>
            </div>

            {/* Three Pillars */}
            <div style={styles.round_frame}>
                <h3 style={{ color: '#005232', fontSize: '16px', fontWeight: 'bold'}}>Take Action Today</h3>
            </div>
            <h1 style={{color: '#005232', fontWeight: 'bold', marginTop: '10px'}}>Our Three Pillars</h1>
             <div className="about-stat-grid" style={{ flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '40px', marginBottom: '40px' }}>
              <div className="about-card" style={styles.card}>
                    <div style = {styles.greenIconPlaceholder}>
                        <img
                          src = {More_Edit}
                          alt = "More_Edit"
                          style={{ width: '50%', height: 'auto', display: 'block' }}
                        />
                    </div>
                    <h3 style = {{color: '#006B2D', textAlign: 'left'}}>
                      Creative Climate Media
                    </h3>
                    <p style = {{color: '#3F4A3E', textAlign: 'left'}}>Redefining storytelling through
                      digital innovation and youth-led
                      narratives that inspire real action.</p>
                </div>

                <div className="about-card" style={styles.card}>
                    <div style = {styles.greenIconPlaceholder}>
                        <img
                          src = {More_Group}
                          alt = "More_Group"
                          style={{ width: '40%', height: 'auto', display: 'block' }}
                        />
                    </div>
                    <h3 style = {{color: '#006B2D', textAlign: 'left'}}>
                      Youth Engagement
                    </h3>
                    <p style = {{color: '#3F4A3E', textAlign: 'left'}}>Hands-on workshops, volunteering,
                      and field activities that build
                      tangible skills for a green future.</p>
                </div>

                <div className="about-card" style={styles.card}>
                    <div style = {styles.greenIconPlaceholder}>
                        <img
                          src = {Team}
                          alt = "Team"
                          style={{ width: '40%', height: 'auto', display: 'block' }}
                        />
                    </div>
                    <h3 style = {{color: '#006B2D', textAlign: 'left'}}>
                      Community Building
                    </h3>
                    <p style = {{color: '#3F4A3E', textAlign: 'left'}}>Fostering a nationwide network of
                      climate guardians through our 24
                      local active chapters.</p>
                </div>
          </div>

          {/* Timeline Section */}
          
            <div style={styles.round_frame}>
                  <h3 style={{ color: '#005232', fontSize: '16px', fontWeight: 'bold'}}>Take Action Today</h3>
            </div>
              <h1 style={{color: '#005232', fontWeight: 'bold', marginTop: '10px'}}>Our Journey</h1>
              <p style={{color: '#191C1C', fontWeight: 500, fontStyle: 'italic', fontSize: '22px', lineHeight: '35.75px', marginBottom: '20px'}}>
                Explore our timeline of progress, highlights, 
                and major landmarks from 2022 to the present day.</p>
            
          <div style={styles.timelien_track}>
            <div style = {styles.timeline_line}></div>
            <div style = {styles.timeline_content}>

            {/* 2022 */}
            <div style = {styles.year_bubble}>
              <h2 style={{color:'#FFFFFF', fontSize:'20px', fontWeight:'400px', lineHeight: '24px', margin: 0}}>2022</h2>
            </div>
            
            <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '7%', width: '90%', maxWidth: '1280px', margin: '48px auto 90px'}}>
                <div style = {{...styles.timeline_card_1, flexDirection: 'column', alignItems: 'flex-end'}}>
                    <div style = {styles.timeline_picture_container}>
                    <img
                      src = {Chad} alt = "ChadChat" style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px'}}
                    />
                    </div>
                    <h2 style={{...styles.timeline_head, color: '#006B2D', textAlign: 'right'}}>BKK Ranger</h2>
                    <h2 style={{...styles.timeline_head, color: '#675B5E', textAlign: 'right'}}>August 2022</h2>
                    <h2 style={{...styles.timeline_head, color: '#3F4A3E', textAlign: 'right'}}>Engaging urban youth in Bangkok to become climate
                      guardians through hands-on workshops and local activism.</h2>
                    <div style={{...styles.timeline_impact_bubble}}>
                        <h2 style = {{...styles.timeline_impact_text}}> 500+ Participants </h2>
                    </div>
                </div>
                <div style = {{...styles.timeline_card_1, flexDirection: 'column', alignItems: 'flex-start'}}>
                 <div style = {styles.timeline_picture_container}>
                 <img
                    src = {Assemble} alt = "Assemble" style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px'}}
                  />
                  </div>
                  <h2 style={{...styles.timeline_head, color: '#006B2D', textAlign: 'left'}}>Mangrove Planting</h2>
                    <h2 style={{...styles.timeline_head, color: '#675B5E', textAlign: 'left'}}>October 2022</h2>
                    <h2 style={{...styles.timeline_head, color: '#3F4A3E', textAlign: 'left'}}>Restoring coastal ecosystems along the Gulf of Thailand to
combat erosion and protect biodiversity.</h2>
                    <div style={{...styles.timeline_impact_bubble}}>
                        <h2 style = {{...styles.timeline_impact_text}}> 2000 Samplings </h2>
                    </div>
                </div> 
              </div>

              {/* 2023 */}
            <div style = {styles.year_bubble}>
              <h2 style={{color:'#FFFFFF', fontSize:'20px', fontWeight:'400px', lineHeight: '24px', margin: 0}}>2023</h2>
            </div>
            
            <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '7%', width: '90%', maxWidth: '1280px', margin: '48px auto 90px'}}>
                <div style = {{...styles.timeline_card_1, flexDirection: 'column', alignItems: 'flex-end'}}>
                    <div style = {styles.timeline_picture_container}>
                    <img
                      src = {climate_education} alt = "climate_education" style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px'}}
                    />
                    </div>
                    <h2 style={{...styles.timeline_head, color: '#006B2D', textAlign: 'right'}}>Environmental Literacy for Sustainable Development: Building Resilience in Asia-Pacific Communities</h2>
                    <h2 style={{...styles.timeline_head, color: '#675B5E', textAlign: 'right'}}>May 2024</h2>
                    <h2 style={{...styles.timeline_head, color: '#3F4A3E', textAlign: 'right'}}>Invited Guest speaker at the webinar, spoke in the topic of Teaching Agro-forestry to Engage Communities</h2>
                    <div style={{...styles.timeline_impact_bubble}}>
                        <h2 style = {{...styles.timeline_impact_text}}> 10k+ Live Viewers </h2>
                    </div>
                </div>
                <div style = {{...styles.timeline_card_1, flexDirection: 'column', alignItems: 'flex-start'}}>
                 <div style = {styles.timeline_picture_container}>
                 <img
                    src = {climate_circle} alt = "climate_circle" style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px'}}
                  />
                  </div>
                  <h2 style={{...styles.timeline_head, color: '#006B2D', textAlign: 'left'}}>Youth Climate Circle</h2>
                    <h2 style={{...styles.timeline_head, color: '#3F4A3E', textAlign: 'left'}}>Monthly SessionsMonthly SessionsMonthly Sessions</h2>
                    <h2 style={{...styles.timeline_head, color: '#3F4A3E', textAlign: 'left'}}>A regular forum for youth to share eco-
                      anxiety concerns and brainstorm community-led solutions.</h2>
                    <div style={{...styles.timeline_impact_bubble}}>
                        <h2 style = {{...styles.timeline_impact_text}}> 24 Chapters Nationwide</h2>
                    </div>
                </div> 
              </div>

              {/* 2024 */}
              <div style = {styles.year_bubble}>
                <h2 style={{color:'#FFFFFF', fontSize:'20px', fontWeight:'400px', lineHeight: '24px', margin: 0}}>2024</h2>
              </div>
              <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '7%', width: '90%', maxWidth: '1280px', margin: '48px auto'}}>
                <div style = {{...styles.timeline_card_2}}>
                  <h2 style={{...styles.timeline_head, color: '#006B2D', textAlign: 'left'}}>Kid's Day</h2>
                  <h2 style={{...styles.timeline_head, color: '#3F4A3E', textAlign: 'left'}}>Eco-education through play for the
                    youngest generation of Earth defenders.</h2>
                  <img
                    src = {kids_day} alt = "kids_day" style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px'}}
                  />
                </div>
                <div style = {{...styles.timeline_card_2, backgroundColor: '#FFFFFF'}}> 
                  <h2 style={{...styles.timeline_head, color: '#006B2D', textAlign: 'left'}}>Greenify Your Career</h2>
                  <h2 style={{...styles.timeline_head, color: '#3F4A3E', textAlign: 'left'}}>Bridging the gap between students and
                  the burgeoning green economy.</h2>
                  <img
                    src = {greenify_career} alt = "greenify_career" style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px'}}
                  />
                </div>

                <div style = {{...styles.timeline_card_2, backgroundColor: '#EFDEE14D'}}>
                  <h2 style={{...styles.timeline_head, color: '#006B2D', textAlign: 'left'}}>Green to Go Summit</h2>
                  <h2 style={{...styles.timeline_head, color: '#3F4A3E', textAlign: 'left'}}>Eco-education through play for the
                  youngest generation of Earth defenders.</h2>
                  <img
                    src = {gathering} alt = "gathering" style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px'}}
                  />
                  </div>
              </div>
              <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '7%', width: '90%', maxWidth: '1280px', margin: '48px auto'}}>
                <div style = {{...styles.timeline_card_2, backgroundColor: '#FFFFFF'}}>
                  <h2 style={{...styles.timeline_head, color: '#006B2D', textAlign: 'left'}}>UNESCAP Exhibition</h2>
                  <h2 style={{...styles.timeline_head, color: '#3F4A3E', textAlign: 'left'}}>Presenting youth-led climate data at the
                    United Nations regional headquarters.</h2>
                </div>
                <div style = {{...styles.timeline_card_2, backgroundColor: '#FFFFFF'}}>
                  <h2 style={{...styles.timeline_head, color: '#006B2D', textAlign: 'left'}}>Greenify Your Career</h2>
                  <h2 style={{...styles.timeline_head, color: '#3F4A3E', textAlign: 'left'}}>Bridging the gap between students and
                    the burgeoning green economy.</h2>
                </div>
                <div style = {{...styles.timeline_card_2, backgroundColor: '#006B2D'}}>
                  <h2 style={{...styles.timeline_head, color: '#FFFFFF', textAlign: 'left'}}>Outfit Diary</h2>
                  <h2 style={{...styles.timeline_head, color: '#FFFFFF', textAlign: 'left'}}>A social media campaign promoting
                      sustainable fashion and conscious consumption habits.</h2>
                </div>
              </div>

            </div> {/*Timeline Content End*/}
          </div> {/*Timeline Track End*/}


        </div> {/*About Content End*/}
    </div> {/*About Pages End*/}
    <div className = "bottom-section">
        <h2>Green Youth</h2>
        <p>© 2024 Green Youth Thailand. Empowering the
          next generation of climate leaders.</p>
    </div>
    </>
  )
}

const styles = {
  card: {
    backgroundColor: '#FFFFFF', // The white color
    borderRadius: '30px',       // Soft, rounded corners
    padding: '25px',            // Inner spacing so text doesn't touch the edge
    width: '350px',             // The width of the square
    maxHeight: '240px',         // Ensures it remains roughly square
    color: '#000000',           // Black text
    boxSizing: 'border-box',    // Keeps padding inside the width
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  round_frame: {
        display: 'flex',
        borderRadius: '30px',
        padding: '20px',
        backgroundColor: '#0052321A',
        width: 'cover',
        height: '8px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center', 
        maxWidth: '200px',
        marginTop: '100px'
    },
    transparent_box: {
      borderRadius: '8px',
      padding: '8px 16px',
      height: '24px',
      width: 'fit-content',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid rgba(0, 0, 0, 0.1)',
      boxShadow: '0px 1px 2px 0px rgba(0, 0, 0, 0.05)',
      backgroundColor: 'transparent'
    }
    ,
  iconPlaceholder: { 
    fontSize: '32px',
    marginBottom: '10px'
  },
  greenIconPlaceholder: {
      display: 'flex',
      width: '48px',
      height: '48px',
      backgroundColor: '#006B2D1A',
      borderRadius: '16px',
      justifyContent: 'center',
      alignItems: 'center',
  },
  title: {
    fontSize: '48px',
    fontWeight: 'bold',
    margin: '0 0 10px 0' // Removes default browser margins
  },
  subtitle: {
    fontSize: '20px',
    fontWeight: 'semiBold',
    margin: '0 0 20px 0'
  },
  bodyText: {
    fontSize: '14px',
    lineHeight: '1.5',
    margin: '0'
  },
  timelien_track: {
    position: 'relative',
    width: '100%',
  },
  timeline_line:{
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    width: '4px',
    backgroundImage: 'linear-gradient(to bottom, #006B2D, #006B2D00)',
    zIndex: 0,
  },
  timeline_content:{
    position: 'relative',
    zIndex: 1,
  },
  year_bubble:{
    display: 'flex',
    width: 90,
    minHeight: 45,
    boxSizing: 'border-box',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '8px, 32px',
    margin: '0 auto',
    borderRadius: '9999px',
    backgroundColor: '#006B2D',
  },
  timeline_card_1: {
    display: 'flex',
    flex: 1,
    minWidth: 0,
    minHeight: 360,
    gap: '2px',
    borderRadius: '12px',
    borderWidth: '1px',
    BorderStyle: 'solid',
    borderColor: '#006D441A',
    backgroundColor: '#FFFFFFB2',
    padding: '24px',
  },
  timeline_card_2: {
    display: 'flex',
    flex: 1,
    minWidth: 0,
    minHeight: 100,
    gap: '2px',
    flexDirection: 'column',
    alignItems: 'flex-start',
    borderRadius: '12px',
    borderWidth: '1px',
    BorderStyle: 'solid',
    borderColor: '#006D441A',
    backgroundColor: '#FFFFFFB2',
    padding: '24px',
  },
  timeline_picture_container: {
    width: '100%',
    height: 215,
    overflow: 'hidden',
    borderRadius: '8px',
    flexShrink: 0,
  },
  timeline_head: {
    fontWeight: 400,
    fontStyle: 'normal',
    fontSize: '16px',
    lineHeight: '24px',
    letterSpacing: 0,
    verticalAlign: 'middle',
  },
  timeline_text: {
    fontWeight: 400,
    fontStyle: 'normal',
    fontSize: '16px',
    margin: 0,
    lineHeight: '24px',
    letterSpacing: 0,
    verticalAlign: 'middle',
  },
  timeline_impact_bubble: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: 135,
    minHeight: 24,
    boxSizing: 'border-box',
    margin: '0 auto',
    borderRadius: '9999px',
    padding: '4px 12px',
    paddingTop: '9px',
    backgroundColor: '#EFDEE1',
  },
  timeline_impact_text: {
    fontWeight: 700,
    fontStyle: 'SemiBold',
    fontSize: '12px',
    lineHeight: '16px',
    color: '#6D6164'
  }
};


export default About_Us