/* YouTube video and playlist submissions for StudyHub courses
   Source: assets/youtube links/YOUTUBE videos submissions for StudyHub App 1.docx */
(function () {
  function lesson(id, title, mins, videos, notes, key) {
    return {
      id: id,
      title: title,
      mins: mins,
      videos: videos || [],
      notes: notes || ['Watch the embedded lecture ' + (videos && videos.length > 1 ? 'videos' : 'video') + ' above and take notes on the key concepts for ' + title + '.'],
      key: key || ['Core principles and worked examples for ' + title]
    };
  }

  var CHE101_PLAYLIST = ['https://youtube.com/playlist?list=PL0o_zxa4K1BWziAvOKdqsMFSB_MyyLAqS&si=mwj9fOg7BberigxQ'];
  var ANA203_PLAYLIST = ['https://youtube.com/playlist?list=PLR_asVAJZZp9tCdpD1yBZdPb0-i_z8CsO&si=Bj9sG9d1F84z9eWA'];

  window.SH_COURSE_ALIASES = {
    'MTH 201': 'MTS 201',
    'MTH 315': 'MTS 315'
  };

  window.SH_COURSE_META = {
    MTS: { name: 'Mathematics', school: 'School of Physical Sciences', color: '#C2410C' },
    MTH: { name: 'Mathematics', school: 'School of Physical Sciences', color: '#C2410C' },
    CHE: { name: 'Chemistry', school: 'School of Physical Sciences', color: '#7A2E4D' },
    PHY: { name: 'Physics', school: 'School of Physical Sciences', color: '#1F3F7A' },
    BIO: { name: 'Biology', school: 'School of Life Sciences', color: '#2F5D50' },
    ANA: { name: 'Anatomy', school: 'School of Basic Medical Sciences', color: '#8B3A3A' },
    MEE: { name: 'Mechanical Engineering', school: 'School of Engineering and Engineering Technology', color: '#3F4E66' }
  };

  window.SH_COURSE_THUMB = function (code) {
    var map = window.SH_COURSE_VIDEOS || {}, aliases = window.SH_COURSE_ALIASES || {};
    var c = map[code] || map[aliases[code]];
    if (!c) return '';
    if (c.thumbnail) return c.thumbnail;
    var topics = c.topics || [];
    for (var i = 0; i < topics.length; i++) {
      var subs = topics[i].subs || [];
      for (var j = 0; j < subs.length; j++) {
        var vids = subs[j].videos || [];
        for (var k = 0; k < vids.length; k++) {
          var m = String(vids[k]).match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/);
          if (m) return 'https://i.ytimg.com/vi/' + m[1] + '/hqdefault.jpg';
        }
      }
    }
    return '';
  };

  window.SH_COURSE_VIDEOS = {
    'MTH 101': {
      title: 'Elementary Mathematics I',
      thumbnail: 'https://i.ytimg.com/vi/1EGFSefe5II/hqdefault.jpg',
      about: 'Foundational calculus covering functions and their graphs, limits, continuity, differentiation from first principles, and rules of differentiation.',
      learn: [
        'Analyze functions and sketch their graphs',
        'Evaluate limits of functions and determine continuity',
        'Compute derivatives from first principles',
        'Apply standard rules of differentiation'
      ],
      topics: [
        {
          title: 'Functions and limits',
          subs: [
            lesson('1.1', 'Functions and their graphs', 30, [
              'https://www.youtube.com/watch?v=1EGFSefe5II'
            ]),
            lesson('1.2', 'Limits of a function', 20, [
              'https://www.youtube.com/watch?v=YNstP0ESndU'
            ]),
            lesson('1.3', 'Continuity', 30, [
              'https://www.youtube.com/watch?v=OEE5-M4aY4k'
            ])
          ]
        },
        {
          title: 'Differentiation',
          subs: [
            lesson('2.1', 'The derivative from first principles', 15, [
              'https://www.youtube.com/watch?v=2IIfjY7Sjns'
            ]),
            lesson('2.2', 'Rules of differentiation', 15, [
              'https://www.youtube.com/watch?v=AdLAkD-r9Rs'
            ])
          ]
        }
      ]
    },

    'MTS 101': {
      title: 'Introductory Mathematics I',
      thumbnail: 'https://i.ytimg.com/vi/N4ryThY-LHE/hqdefault.jpg',
      about: 'Foundational first-semester mathematics covering set theory, real numbers, mathematical induction, sequences and series, polynomials, trigonometry, and the binomial theorem.',
      learn: [
        'Perform set operations and represent relationships with Venn diagrams',
        'Classify real numbers and prove statements using mathematical induction',
        'Solve quadratic equations, sequences, series, and trigonometric identities',
        'Expand expressions using the binomial theorem'
      ],
      topics: [
        {
          title: 'Set Theory & Real Numbers',
          subs: [
            lesson('1.1', 'Set Theory: Subsets, Union, Intersections, Complement', 25, [
              'https://youtu.be/N4ryThY-LHE?si=zAnBdyivKDGQcquK',
              'https://youtu.be/8zChLbQKtVI?si=OJ0DDL9GMTnSk_Gk'
            ]),
            lesson('1.2', 'Set Theory: Venn diagrams', 18, [
              'https://youtu.be/nO-plIYeA_0?si=z3SYrrO64GL8s-oI'
            ]),
            lesson('1.3', 'Real numbers: Integers, Rational and Irrational Numbers', 20, [
              'https://youtu.be/vbPUS-0Wbv4?si=Fh_a40XFcJwq-ktI'
            ])
          ]
        },
        {
          title: 'Induction, Sequences & Polynomials',
          subs: [
            lesson('2.1', 'Mathematical Induction', 28, [
              'https://youtu.be/uJdyDzUOUME?si=0qDLncgZJ4BQU4Yc',
              'https://youtu.be/sTc1oFUuXSs?si=ihShxAH6E_MLnXsE'
            ]),
            lesson('2.2', 'Sequences and Series for Real Numbers', 22, [
              'https://youtu.be/YXO95GzfTkc?si=6hS9r4_dmY26zljC'
            ]),
            lesson('2.3', 'Polynomials: Quadratic Equations', 20, [
              'https://youtu.be/5fOavu0X1Z0?si=78B4HPMsaP2d33pU'
            ])
          ]
        },
        {
          title: 'Trigonometry & Binomial Theorem',
          subs: [
            lesson('3.1', 'Trigonometry: Circular Measure & Functions of Angles of any Magnitude', 24, [
              'https://youtu.be/v4eUxyMip0c?si=jKreH2U-3obUVB89'
            ]),
            lesson('3.2', 'Trigonometry: Addition and Factor Formulae', 22, [
              'https://youtu.be/-rNLoegrnRQ?si=jH5uXb5tPplxIzJi'
            ]),
            lesson('3.3', 'Binomial Theorem', 30, [
              'https://youtu.be/PEdVibZhj8Y?si=XSx08PfQilTPU59o',
              'https://youtu.be/j2KlcrbEwfs?si=j6gS2gPvhDhPIb4i',
              'https://youtu.be/dG7fUZMEmaM?si=ck-OSHpr_7rSaIiS'
            ])
          ]
        }
      ]
    },

    'CHE 101': {
      title: 'General Chemistry I',
      thumbnail: 'https://i.ytimg.com/vi/-KfG8kH-r3Y/hqdefault.jpg',
      about: 'Core first-semester general chemistry covering atomic theory, electronic configuration, thermochemistry, chemical kinetics, equilibrium, electrochemistry, radioactivity, and solutions.',
      learn: [
        'Explain atomic structure, quantum numbers, and electronic configuration',
        'Apply Hess\'s Law, enthalpy, entropy, and Gibbs free energy to reactions',
        'Analyze reaction rates, rate laws, and chemical equilibrium',
        'Solve problems in electrochemistry, radioactivity, and colligative properties'
      ],
      playlist: CHE101_PLAYLIST[0],
      topics: [
        {
          title: 'Atomic Structure & Electronic Theory',
          subs: [
            lesson('1.1', 'Atoms: Atomic Structures and Modern Electronic Theory of Atoms', 25, [
              'https://www.youtube.com/watch?v=4sLXUr2HWIs',
              CHE101_PLAYLIST[0]
            ]),
            lesson('1.2', 'Aufbau Method, Hund\'s Rule, Pauli Exclusion Principles', 20, [
              'https://www.youtube.com/watch?v=C6afrc1QS6Y',
              CHE101_PLAYLIST[0]
            ]),
            lesson('1.3', 'Atomic Spectra: Absorption and Emission Spectra', 20, [
              'https://www.youtube.com/watch?v=1uPyq63aRvg',
              CHE101_PLAYLIST[0]
            ])
          ]
        },
        {
          title: 'Chemical Kinetics & Equilibrium',
          subs: [
            lesson('2.1', 'Reaction Rate, Factors, Rate Law & Rate Order', 25, [
              'https://www.youtube.com/watch?v=wYqQCojggyM',
              CHE101_PLAYLIST[0]
            ]),
            lesson('2.2', 'Integrated Rate Law, Half-life & Arrhenius Equation', 25, [
              'https://www.youtube.com/watch?v=16fFjAcxJSc',
              CHE101_PLAYLIST[0]
            ]),
            lesson('2.3', 'Mechanism of Chemical Reactions', 20, [
              'https://www.youtube.com/watch?v=ShzW1LoQgoc',
              CHE101_PLAYLIST[0]
            ]),
            lesson('2.4', 'Chemical Equilibrium: Concepts & Calculations (Kp, Kc)', 25, [
              'https://www.youtube.com/watch?v=s0PnM_LlUp4',
              CHE101_PLAYLIST[0]
            ])
          ]
        },
        {
          title: 'Energetics, Electrochemistry, Radioactivity & Solutions',
          subs: [
            lesson('3.1', 'Energetics & Thermodynamics: Heat, Work, Hess Law, Enthalpy, Entropy, Gibbs Free Energy', 30, [
              'https://www.youtube.com/watch?v=8N1BxHgsoOw',
              CHE101_PLAYLIST[0]
            ]),
            lesson('3.2', 'Electrochemistry: Electrochemical Cells, Electrode Potential & Electrolysis', 25, [
              'https://www.youtube.com/watch?v=9blB-uMTIAM',
              CHE101_PLAYLIST[0]
            ]),
            lesson('3.3', 'Radioactivity: Decay, Half-life, Nuclear Fission & Fusion', 25, [
              'https://www.youtube.com/watch?v=4mI9d0IUGxc',
              CHE101_PLAYLIST[0]
            ]),
            lesson('3.4', 'Solutions & Colligative Properties', 20, [
              'https://www.youtube.com/watch?v=c8dDLe37ONg',
              CHE101_PLAYLIST[0]
            ])
          ]
        }
      ]
    },

    'PHY 101': {
      title: 'General Physics I (Mechanics)',
      thumbnail: 'https://i.ytimg.com/vi/b1t41Q3xRM8/hqdefault.jpg',
      about: 'Introductory mechanics covering units and dimensions, vectors, kinematics, Newton\'s laws, work and energy, momentum, rotational dynamics, oscillations, and gravitation.',
      learn: [
        'Perform dimensional analysis and vector operations',
        'Solve kinematics problems in 1D, free fall, and projectile motion',
        'Apply Newton\'s laws, work-energy theorem, and conservation of momentum',
        'Analyze rotational motion, simple harmonic motion, and universal gravitation'
      ],
      topics: [
        {
          title: 'Units, Dimensions & Vectors',
          subs: [
            lesson('1.1', 'Standards and Units, Units and Dimensions', 25, [
              'https://www.youtube.com/playlist?list=PL0o_zxa4K1BU6wPPLDsoTj1_wEf0LSNeR',
              'https://www.youtube.com/playlist?list=PLZnG0S6egzS-o5tIiAUP1jXOvFUSqvFrP'
            ]),
            lesson('1.2', 'Vectors: Definition, Addition, Product, Components & Unit Vectors', 30, [
              'https://www.youtube.com/playlist?list=PLd9C0mK68wgJNPZ0WmUqxfJanZQ_Ocg8C',
              'https://www.youtube.com/playlist?list=PLZnG0S6egzS-o5tIiAUP1jXOvFUSqvFrP',
              'https://www.youtube.com/watch?v=0iNrGpwZwog'
            ])
          ]
        },
        {
          title: 'Kinematics & Laws of Motion',
          subs: [
            lesson('2.1', 'Displacement, Velocity, Acceleration, Free Fall & Projectiles', 35, [
              'https://www.youtube.com/playlist?list=PLuRfL8alk4ToX_yLpZXv49RsfyMcbvyfI',
              'https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0',
              'https://www.youtube.com/watch?v=-Py2zI29THg'
            ]),
            lesson('2.2', 'Fundamental Laws of Mechanics: Forces, Interactions & Friction', 30, [
              'https://www.youtube.com/playlist?list=PLmEdJE-iyFbETpGJhUCEuAR7MWrf32mSw',
              'https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0'
            ]),
            lesson('2.3', 'Newton\'s Laws of Motion', 30, [
              'https://www.youtube.com/playlist?list=PLmEdJE-iyFbETpGJhUCEuAR7MWrf32mSw',
              'https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0'
            ])
          ]
        },
        {
          title: 'Work, Energy & Momentum',
          subs: [
            lesson('3.1', 'Work and Energy, Kinetic Energy, Power', 25, [
              'https://www.youtube.com/playlist?list=PL0o_zxa4K1BU6wPPLDsoTj1_wEf0LSNeR',
              'https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0'
            ]),
            lesson('3.2', 'Momentum and Impulse', 25, [
              'https://www.youtube.com/playlist?list=PL0o_zxa4K1BU6wPPLDsoTj1_wEf0LSNeR',
              'https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0'
            ]),
            lesson('3.3', 'Principle of Conservation of Energy & Elastic Collisions', 25, [
              'https://www.youtube.com/playlist?list=PL0o_zxa4K1BU6wPPLDsoTj1_wEf0LSNeR',
              'https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0'
            ])
          ]
        },
        {
          title: 'Rotational Motion, Oscillations & Gravitation',
          subs: [
            lesson('4.1', 'Angular Velocity, Acceleration & Energy in Rotational Motion', 25, [
              'https://www.youtube.com/playlist?list=PL3LDyy4TlHrPo-LZhuabKRrR5hMApany-',
              'https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0'
            ]),
            lesson('4.2', 'Rotational Dynamics and Angular Momentum', 25, [
              'https://www.youtube.com/playlist?list=PL3LDyy4TlHrPo-LZhuabKRrR5hMApany-',
              'https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0'
            ]),
            lesson('4.3', 'Parallel Axis Theorem, Torque & Rotation about a Moving Axis', 25, [
              'https://www.youtube.com/playlist?list=PL3LDyy4TlHrPo-LZhuabKRrR5hMApany-',
              'https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0'
            ]),
            lesson('4.4', 'Simple Harmonic Motion and the Simple Pendulum', 25, [
              'https://www.youtube.com/playlist?list=PL0o_zxa4K1BU6wPPLDsoTj1_wEf0LSNeR',
              'https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0'
            ]),
            lesson('4.5', 'Damped Oscillation, Forced Oscillation and Resonance', 25, [
              'https://www.youtube.com/playlist?list=PLuRfL8alk4ToX_yLpZXv49RsfyMcbvyfI',
              'https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0'
            ]),
            lesson('4.6', 'Universal Gravitation & Gravitational Potential Energy', 25, [
              'https://www.youtube.com/playlist?list=PLPyapQSxH6mZlb_U88S7nLLSCNW87FTHo',
              'https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0'
            ])
          ]
        }
      ]
    },

    'BIO 101': {
      title: 'General Biology I',
      thumbnail: 'https://i.ytimg.com/vi/BkUxxIlamyE/hqdefault.jpg',
      about: 'Introduction to biology covering characteristics of life, classification, cell structure and division, microorganisms, plant and animal diversity, reproduction, genetics, evolution, and ecology.',
      learn: [
        'Describe the characteristics of living things and modern biological classification',
        'Identify cellular organelles and compare plant and animal cells',
        'Explain viruses, bacteria, fungi, and non-vascular/vascular plants',
        'Understand asexual/sexual reproduction, Mendelian genetics, evolution, and ecology'
      ],
      topics: [
        {
          title: 'Life, Classification & Cell Biology',
          subs: [
            lesson('1.1', 'Definition of Biology and the Characteristics of Life', 15, [
              'https://youtu.be/BkUxxIlamyE?si=KUDrOKTL04InnIpE'
            ]),
            lesson('1.2', 'Diversity and Classification: Prokaryotes & Eukaryotes', 20, [
              'https://youtu.be/7583hOuZQTQ?si=_1DhIuaGVgVpiVnE'
            ]),
            lesson('1.3', 'Cell Structure, Organisation & Functions of Organelles', 22, [
              'https://youtu.be/t5DvF5OVr1Y?si=rDoDd0CEkZa6sljY',
              'https://www.youtube.com/watch?v=URUJD5NEXC8'
            ]),
            lesson('1.4', 'Difference between Plant and Animal Cell', 15, [
              'https://youtu.be/KiL1nBT-Oog?si=Og4SXxxOOcaAtysx'
            ]),
            lesson('1.5', 'The Cell: Cell Division, Mitosis and Meiosis, Characteristics, Differences and Similarities', 15, [
              'https://www.youtube.com/watch?v=zrKdz93WlVk'
            ])
          ]
        },
        {
          title: 'Microorganisms, Fungi & Plant Diversity',
          subs: [
            lesson('2.1', 'Forms and Function of Viruses: Bacteriophage T4', 18, [
              'https://youtu.be/Axj4PJFoGjA?si=NemNzyDda3cjUb9z'
            ]),
            lesson('2.2', 'Forms and Function of Bacteria: Escherichia coli', 18, [
              'https://youtu.be/b15Hy3jCPDs?si=kMNPcLj0Z2QeW2T1'
            ]),
            lesson('2.3', 'Varieties, Life Cycles & Function of Fungi', 20, [
              'https://youtu.be/gIEm3QV58Dw?si=qmV0M731p5bC5t4y',
              'https://www.youtube.com/watch?v=H5dKKo9Pjos'
            ]),
            lesson('2.4', 'Non-Vascular Plants: Algae, Moss & Liverwort', 20, [
              'https://youtu.be/wzi4q-nInkg?feature=shared',
              'https://www.youtube.com/watch?v=eN5ROvxpx8Q'
            ]),
            lesson('2.5', 'Vascular Plants: Gymnosperms & Angiosperms', 20, [
              'https://youtu.be/SAM5mcHkSxU?si=aOCEsR-SqugCuBex',
              'https://www.youtube.com/watch?v=NRWRU1LGAbs'
            ])
          ]
        },
        {
          title: 'Reproduction, Genetics, Evolution & Ecology',
          subs: [
            lesson('3.1', 'Asexual Reproduction', 18, [
              'https://youtu.be/GJiI8poAamU?si=j4VYkpO57Gs3T68F'
            ]),
            lesson('3.2', 'Sexual Reproduction: Gametogenesis, Fertilisation & Development', 20, [
              'https://youtu.be/R8_ScKzLAfE?si=XXlSyQb3fMBzDLJE'
            ]),
            lesson('3.3', 'Introduction to Mendelian Genetics & Limitations', 25, [
              'https://youtu.be/3f_eisNPpnc?si=EbMTuKGGGR17-hZ5',
              'https://www.youtube.com/watch?v=-FJWTDqlvbU'
            ]),
            lesson('3.4', 'Evolution: Introduction & Factors', 18, [
              'https://youtu.be/dyiZaHIRM6w?si=CzV1XFllMkE71Anj'
            ]),
            lesson('3.5', 'Ecology', 18, [
              'https://youtu.be/9dAcEBXAFoo?si=x8PYiZtqfF5Q5D0_'
            ])
          ]
        }
      ]
    },

    'PHY 103': {
      title: 'General Physics III',
      thumbnail: 'https://i.ytimg.com/vi/HALbtyDUjp0/hqdefault.jpg',
      about: 'Properties of matter, elasticity, hydrostatics, hydrodynamics, viscosity, surface tension, temperature, and the kinetic theory of gases.',
      learn: [
        'Apply Hooke\'s law and Young\'s, shear, and bulk moduli',
        'Solve problems in hydrostatics, buoyancy, and Archimedes\' principle',
        'Use Bernoulli\'s and continuity equations in hydrodynamics',
        'Analyze viscosity, Poiseuille\'s equation, and surface tension'
      ],
      topics: [
        {
          title: 'Elasticity & Properties of Matter',
          subs: [
            lesson('1.1', 'Elasticity: Hooke\'s Law, Young\'s, Shear & Bulk Moduli', 25, [
              'https://youtu.be/HALbtyDUjp0?si=8Rqr6mgI5ZUOUNDA',
              'https://youtube.com/playlist?list=PLYVDsiuOZP5oV8wwEEI7TuP4OcRSmndy_&si=6lcd_39ZvTAtP9T9',
              'https://www.youtube.com/watch?v=OutxSSkTchQ'
            ])
          ]
        },
        {
          title: 'Fluid Mechanics & Thermal Physics',
          subs: [
            lesson('2.1', 'Fluid at Rest', 25, [
              'https://youtube.com/playlist?list=PL2ezV3TVIcZTeQIY60mWaTa_RZ3aIyboK&si=r9iUwGFEuNDjIAj0'
            ]),
            lesson('2.2', 'Hydrostatics, Buoyancy & Hydrodynamics (Bernoulli & Continuity)', 30, [
              'https://youtube.com/playlist?list=PL2ezV3TVIcZQQ-VfnLhL38OP5C9GBsoqw&si=IDOUsfBe0vK8habp',
              'https://www.youtube.com/watch?v=Qgl_l0H7Qgc'
            ]),
            lesson('2.3', 'Viscosity, Laminar Flow & Surface Tension', 30, [
              'https://youtube.com/playlist?list=PL2ezV3TVIcZTlZdcFD41sUG3lbGURX-RG&si=Gaby5EyNv_0aWo85',
              'https://www.youtube.com/watch?v=UeQu19VChjE'
            ]),
            lesson('2.4', 'Temperature: The Zeroth Law of Thermodynamics', 10, [
              'https://www.youtube.com/watch?v=S2hsaTO0bO8'
            ]),
            lesson('2.5', 'Kinetic Theory of Gases', 20, [])
          ]
        }
      ]
    },

    'CHE 205': {
      title: 'Physical Chemistry',
      thumbnail: 'https://i.ytimg.com/vi/robEY-idcLU/hqdefault.jpg',
      about: 'Kinetic theory of gases, behaviour of real gases, laws of thermodynamics, phase equilibria, and chemical reaction kinetics.',
      learn: [
        'Describe the kinetic theory of gases and real gas deviations',
        'Apply the laws of thermodynamics, entropy, enthalpy, and free energy',
        'Interpret phase equilibria and zero, first, and second order rate laws'
      ],
      playlist: 'https://youtube.com/playlist?list=PLVBTodANSR8k77chxAPxGKcagm0eBPuu2&si=wJcNC7JYbc9GY_85',
      topics: [
        {
          title: 'Gases, Thermodynamics & Kinetics',
          subs: [
            lesson('1.1', 'Kinetic Theory of Gases & Behaviour of Real Gases', 30, [
              'https://www.youtube.com/watch?v=oRDuEvMvXwY',
              'https://youtube.com/playlist?list=PLVBTodANSR8k77chxAPxGKcagm0eBPuu2&si=wJcNC7JYbc9GY_85'
            ]),
            lesson('1.2', 'Laws of Thermodynamics, Entropy, Enthalpy & Free Energy', 30, [
              'https://www.youtube.com/watch?v=lN66F9V7-_Q',
              'https://youtube.com/playlist?list=PLVBTodANSR8k77chxAPxGKcagm0eBPuu2&si=wJcNC7JYbc9GY_85'
            ]),
            lesson('1.3', 'Phase Equilibria & Rate Laws (Zero, First & Second Order)', 30, [
              'https://www.youtube.com/watch?v=7I0Xg92_eA4',
              'https://youtube.com/playlist?list=PLVBTodANSR8k77chxAPxGKcagm0eBPuu2&si=wJcNC7JYbc9GY_85'
            ])
          ]
        }
      ]
    },

    'CHE 203': {
      title: 'Organic Chemistry',
      thumbnail: 'https://i.ytimg.com/vi/Efh5GkVbhEc/hqdefault.jpg',
      about: 'Nomenclature, isomerism, hybridisation, hydrocarbons, aromatic compounds, free radical substitution, alcohols, and haloalkanes.',
      learn: [
        'Name organic compounds and analyze isomerism and hybridisation',
        'Predict physical properties and reactivity of organic molecules',
        'Understand aromatic reactions, free radical substitution, alcohols, and haloalkanes'
      ],
      topics: [
        {
          title: 'Foundations & Hydrocarbons',
          subs: [
            lesson('1.1', 'Introduction, Nomenclature, Isomerism, Hybridisation & Hydrocarbons', 30, [
              'https://youtube.com/playlist?list=PLrbbdKPpHzDSGV_iPLzDRwbEV0VaNHIpo&si=lUylp_UBpWBc0a5g'
            ]),
            lesson('1.2', 'Factors Affecting Structures & Physical Properties of Organic Compounds', 25, [
              'https://youtube.com/playlist?list=PLrbbdKPpHzDRHsOz_4iFx7ydDzEUj0sp2&si=wizRyXCsVqk29vXs'
            ])
          ]
        },
        {
          title: 'Functional Groups & Reaction Mechanisms',
          subs: [
            lesson('2.1', 'Aromatic Organic Reactions and Compounds', 30, [
              'https://youtube.com/playlist?list=PLrbbdKPpHzDSEqmLiOQ-VOm4VVByNcVJP&si=02hqk-cmUrMWw8vV'
            ]),
            lesson('2.2', 'Free Radical Substitution Reaction in Alkanes', 25, [
              'https://youtube.com/playlist?list=PLrbbdKPpHzDRAKXWgyD56OIvwRd0tJaku&si=KVAWGd3SWQDoRZ4x'
            ]),
            lesson('2.3', 'Alcohols', 25, [
              'https://youtube.com/playlist?list=PLrbbdKPpHzDTTkq_8nXA42xb86TACP4Wg&si=1hkt9X_Jhc5ySKLu'
            ]),
            lesson('2.4', 'Haloalkanes', 25, [
              'https://youtube.com/playlist?list=PLrbbdKPpHzDSkm7FcajueoGJik1xvEXrf&si=gAlNFWg06FKMyqpg'
            ]),
            lesson('2.5', 'Photochemistry and application of free radical chemistry in organic synthesis', 25, [])
          ]
        }
      ]
    },

    'ANA 203': {
      title: 'Gross Anatomy of the Upper Limb',
      thumbnail: 'https://i.ytimg.com/vi/vIeuD0pQNr8/hqdefault.jpg',
      about: 'Detailed gross anatomy of the upper limb including osteology, joints, pectoral region, axilla, brachial plexus, cubital fossa, and anatomical snuff box.',
      learn: [
        'Identify bones and joints of the upper limb (shoulder, elbow, wrist)',
        'Describe the pectoral region, mammary gland, and axilla vasculature',
        'Trace the brachial plexus, cubital fossa, and anatomical snuff box'
      ],
      playlist: ANA203_PLAYLIST[0],
      topics: [
        {
          title: 'Osteology & Joints of the Upper Limb',
          subs: [
            lesson('1.1', 'Osteology & Joints of the Upper Limb (Shoulder, Elbow, Wrist)', 35, [
              'https://www.youtube.com/watch?v=mGDUG-MYRPs',
              ANA203_PLAYLIST[0]
            ])
          ]
        },
        {
          title: 'Regions, Nerves & Vessels',
          subs: [
            lesson('2.1', 'Pectoral Region, Mammary Gland & Axilla', 30, [
              'https://www.youtube.com/watch?v=MorKbtoXGmk',
              ANA203_PLAYLIST[0]
            ]),
            lesson('2.2', 'Brachial Plexus, Cubital Fossa & Anatomical Snuff Box', 30, [
              'https://www.youtube.com/watch?v=mdnTFA2588Q',
              ANA203_PLAYLIST[0]
            ])
          ]
        }
      ]
    },

    'MTS 315': {
      title: 'Engineering Mathematics I',
      thumbnail: 'https://i.ytimg.com/vi/FrF1QBP8ejo/hqdefault.jpg',
      about: 'Ordinary differential equations, Bernoulli equations, Laplace transforms, method of undetermined coefficients, and variation of parameters.',
      learn: [
        'Form and solve first-order ordinary differential equations and Bernoulli equations',
        'Compute Laplace transforms and apply them to differential equations',
        'Solve higher-order ODEs using undetermined coefficients and variation of parameters'
      ],
      topics: [
        {
          title: 'First-Order Differential Equations',
          subs: [
            lesson('1.1', 'Introduction to Differential Equations', 20, [
              'https://youtu.be/FrF1QBP8ejo?si=Gw95vWiI90PJyWn2'
            ]),
            lesson('1.2', 'Formation of Differential Equations', 18, [
              'https://youtu.be/m_1vmE7CCfE?si=6s3rN3DYH4nPzizC'
            ]),
            lesson('1.3', 'Solution to First Order Differential Equations', 22, [
              'https://youtu.be/IFpT-Ptmkyg?si=1EhEBJcvUYEPuRzk'
            ]),
            lesson('1.4', 'Bernoulli Equation', 20, [
              'https://youtu.be/BoI_ej-T0V4?si=NSd_ENYuNY4Kjct1'
            ])
          ]
        },
        {
          title: 'Laplace Transforms & Higher-Order Methods',
          subs: [
            lesson('2.1', 'Laplace Transformation', 22, [
              'https://youtu.be/MppvruSD868?si=dSJMYI0kwVI6-sjI'
            ]),
            lesson('2.2', 'Solving D.E by Laplace Transform', 24, [
              'https://youtu.be/gS0hSbGI9Dg?si=aY3HVSFpExZv8L4r'
            ]),
            lesson('2.3', 'Method of Undetermined Coefficient', 22, [
              'https://youtu.be/P3fc6v191mA?si=uvIlULz-GOhYUEqP'
            ]),
            lesson('2.4', 'Method of Variation of Parameters', 24, [
              'https://youtu.be/Ik3YW1JGr_A?si=nO5b2KycMoSSxEKV'
            ])
          ]
        }
      ]
    },

    'CHE 315': {
      title: 'Instrumental Methods of Analysis',
      thumbnail: 'https://i.ytimg.com/vi/9gmNSJ5zLN0/hqdefault.jpg',
      about: 'Analytical process, figures of merit, electromagnetic radiation, UV-Vis and IR spectroscopy, flame photometry, AAS, luminescence, and sampling techniques.',
      learn: [
        'Understand the analytical process and evaluate figures of merit',
        'Explain electromagnetic waves, absorption, and emission spectra',
        'Apply UV-Vis, IR spectroscopy, flame photometry, AAS, and fluorescence',
        'Select appropriate sampling techniques in analytical chemistry'
      ],
      topics: [
        {
          title: 'Analytical Foundations & Radiation',
          subs: [
            lesson('1.1', 'The Analytical Process: How Analytical Chemistry is Done', 18, [
              'https://youtu.be/9gmNSJ5zLN0?si=-YhkbjeRDYmFddxf'
            ]),
            lesson('1.2', 'Figures of Merit in Analytical Chemistry', 25, [
              'https://youtube.com/playlist?list=PLvRkA5MhqcLrvyfFz5gC39MHx76w8Zj0Q&si=ODTfABw-uoiA9ZXU'
            ]),
            lesson('1.3', 'Instrumental Methods of Analysis: An Introduction', 18, [
              'https://youtu.be/GG7n4xcgsZI?si=Kt5SSltKd2c9weum'
            ]),
            lesson('1.4', 'What are Electromagnetic Waves?', 22, [
              'https://youtube.com/playlist?list=PLvRkA5MhqcLopMDdF4p-W09NWGj_O6jWH&si=zaOcJe8k7PZOb5-Q'
            ]),
            lesson('1.5', 'Electromagnetic Spectrum: An Introduction', 18, [
              'https://youtu.be/FrfcjNTapCU?si=JyVwT0Ayjkgxb79u'
            ]),
            lesson('1.6', 'Absorption and Emission of Electromagnetic Radiation', 20, [
              'https://youtu.be/j_MX9tA073s?si=-JpdYsGe4XuEGSyM'
            ])
          ]
        },
        {
          title: 'Spectroscopy, Spectrometry & Sampling',
          subs: [
            lesson('2.1', 'UV-Visible Spectroscopy', 28, [
              'https://youtube.com/playlist?list=PLvRkA5MhqcLq4LpRZcyibJxv3yMt7cRtk&si=bdVEs3rhClZraPcm'
            ]),
            lesson('2.2', 'Infrared Spectroscopy', 28, [
              'https://youtube.com/playlist?list=PLvRkA5MhqcLp2uMarkxAELHz0oq9SjK2S&si=c_ORy3fET6zR4EGO'
            ]),
            lesson('2.3', 'Flame Photometry (Flame Emission Spectroscopy)', 18, [
              'https://youtu.be/2tJqZStFwjU?si=pSuD3VjRWr7ZcfHN'
            ]),
            lesson('2.4', 'Atomic Absorption Spectrometry', 20, [
              'https://youtu.be/d51XSG3i4vg?si=y-Yb2Ein1Gcq2SBI'
            ]),
            lesson('2.5', 'Fluorescence and Phosphorescence', 20, [
              'https://youtu.be/kBFQET5M_wY?si=ghqaNXv5ctCFJIuD'
            ]),
            lesson('2.6', 'Sampling, Sampling Techniques and Methods in Analytical Chemistry', 20, [
              'https://youtu.be/-dkv9SCTxBs?si=OCmtdrBKBsEwluAd'
            ])
          ]
        }
      ]
    },

    'MEE 101': {
      title: 'Engineering Drawing I',
      thumbnail: 'https://i.ytimg.com/vi/0Q6QwvtjVm8/hqdefault.jpg',
      about: 'Foundational engineering graphics covering drawing instruments, paper sizes, lettering, geometrical construction, tangency, pictorial drawing, orthographic projection, and surface development.',
      learn: [
        'Use standard engineering drawing instruments, paper layouts, and line types',
        'Perform geometrical constructions, bisections, polygons, and tangency',
        'Create isometric, oblique, perspective, and orthographic projections',
        'Apply dimensioning and develop simple geometric surfaces'
      ],
      topics: [
        {
          title: 'Foundations & Geometrical Construction',
          subs: [
            lesson('1.1', 'Instruments for Engineering Drawing and their Uses', 15, [
              'https://www.youtube.com/watch?v=0Q6QwvtjVm8'
            ]),
            lesson('1.2', 'Drawing Paper Sizes, Margins and Title Blocks', 15, [
              'https://www.youtube.com/watch?v=OOMLwD0ogrk'
            ]),
            lesson('1.3', 'Lettering and Types of Line', 15, [
              'https://www.youtube.com/watch?v=AK4p_xZLeFY'
            ]),
            lesson('1.4', 'Geometrical Construction: Bisection of Lines and Angles and their Applications', 20, [
              'https://www.youtube.com/watch?v=Vb6Ftyc5-Y4'
            ]),
            lesson('1.5', 'Polygon, Tangency, Locus of Simple Mechanisms', 20, [
              'https://www.youtube.com/watch?v=RvgKKN20Vws'
            ])
          ]
        },
        {
          title: 'Projections, Dimensioning & Development',
          subs: [
            lesson('2.1', 'Pictorial Drawing: Isometric, Oblique and Perspectives', 20, [
              'https://www.youtube.com/watch?v=8GO0u7mRxvI'
            ]),
            lesson('2.2', 'Orthographic Projection', 20, [
              'https://www.youtube.com/watch?v=dKNnTxwSS-Q'
            ]),
            lesson('2.3', 'Dimensioning and Development of Simple Shapes', 35, [
              'https://www.youtube.com/watch?v=FBR8o8jA4Q8'
            ])
          ]
        }
      ]
    }
  };
})();
