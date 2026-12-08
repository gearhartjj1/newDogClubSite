import { Link } from 'react-router-dom';
import styles from './InfoPage.module.css';

interface ClassDescription {
  title: string;
  description: string[];
}

interface ClassCategory {
  category: string;
  notes?: string[];
  classes: ClassDescription[];
}

// Hardcoded for now; will move to the database later
const classCategories: ClassCategory[] = [
  {
    category: 'Obedience',
    classes: [
      {
        title: 'Puppy Pre-School',
        description: [
          "This class provides vital socialization to other puppies and people and offers training in basic obedience exercises. We'll help you to teach your puppy how to sit, down, come when called, walk nicely on leash and other skills. Your puppy will have fun while being introduced to important new experiences to help build their confidence. Supervised playtime and socialization are part of every class.",
          'Puppies that attend a minimum of 6 weeks of Puppy Pre-School are eligible to be tested for the AKC S.T.A.R. Puppy Award by demonstrating their skills learned in class. Please bring a mat or towel for your dog to lie on.',
          'Prerequisites: Puppies must have had their first set of vaccinations. Pre-School is for pups from 8 to 14 weeks old as of the date of the first class. Only flat buckle collars and harnesses may be used in this class.',
        ],
      },
      {
        title: 'Building Puppy Confidence',
        description: [
          'This class is intended for puppies that are 15 - 24 weeks old. It will be a mixture of obedience and other activities meant to expose the dog to new experiences. We will use inflatable pods, ladders on the floor, an agility table, and a variety of other things to give the puppies experiences, in a safe environment, that will help them become more confident in new situations. We will also teach you the beginning of basic obedience to help you get your puppy on the road to becoming a well behaved dog. This class also offers the S.T.A.R. Puppy program.',
          'Prerequisites: Puppies must have had their second set of vaccinations. This class is for pups from 15 to 24 weeks old as of the date of the first class. Only flat buckle collars and harnesses may be used in this class. Please bring a mat or towel that your dog lies on at home.',
          'This class is very similar to the Family Manners Foundation obedience class. However, it is for puppies that may not be ready for more dominant adult dogs in a regular basic obedience class. Please bring a small blanket or mat or towel for your dog to lie on.',
        ],
      },
      {
        title: 'Family Manners Obedience I',
        description: [
          'This class will teach your dog basic obedience, and how to be a welcome and appreciated home companion. This course is many dogs\' first experience with formal training. The material that dogs and handlers learn in this class is the foundation upon which any further obedience, agility, or other training class builds. We cover basic commands such as "Sit," "Stay," "Down," "Come When Called," "Walk on a Leash Without Pulling," "Do Not Jump on People" and "Pay Attention to Your Handler."',
          'Prerequisites: Dogs must be at least six months old.',
        ],
      },
      {
        title: 'Family Manners Obedience II',
        description: [
          "Family Manners II is designed for dogs and their handlers who have completed a Family Manners I Obedience course at KCTC and who already know sit, down, stand, stay, come, and heel. The course is intended for those dogs and handlers that aren't quite ready for Family Manners III, but need something more challenging than repeating Family Manners I. Approximately half of the class time is devoted to improving and polishing the basic skills. The other half is devoted to learning new skills, while introducing competition basics for obedience, rally obedience, or CGC testing.",
          'Prerequisites: Family Manners Obedience I at KCTC, or equivalent 6 or 7-week class. If you are not sure about a previous class you have taken, please call us at 412-833-2211.',
        ],
      },
      {
        title: 'Canine Good Citizen (CGC), Advanced CGC and Therapy Dog Training',
        description: [
          'This class concentrates on practicing the skills that are included in the American Kennel Club (AKC) Canine Good Citizen (CGC) test, the Advanced CGC test (called the AKC Community Canine [CGCA] test), and various therapy dog programs. The CGC and CGCA programs are designed to recognize dogs who have good manners at home and in public. AKC now issues Title Certificates to dogs that pass the CGC and CGCA tests.',
          'The CGC and CGCA part of the class covers ten primary skills. The various therapy dog programs include additional skills such as reactions to children, medical equipment and food.',
          'To receive either AKC or therapy dog certification, dogs must take the respective tests. The test itself is not part of the class.',
          'Prerequisites: Dogs must be well-mannered around people and other dogs, be under control at all times, must like people, and not jump on people. Dogs also must have successfully completed the Family Manners II class, or obtain Instructor approval for waiving this requirement. They must also be able to walk easily on a loose leash. Prong collars are not allowed in this class.',
        ],
      },
      {
        title: 'Family Manners III/Obedience Reinforcement',
        description: [
          'This class is for the dog/handler team who has completed Family Manners II and learned the basics of obedience (sit, down, heel, stand, stay, recall), but would like to go on, either for competition or to improve the behavior of the family pet. In addition to improving those skills already learned, we will learn additional exercises and skills. We will introduce some competition level skills including off leash heeling. Since we sometimes work off leash as a group in this class, we cannot take reactive dogs.',
          "Dogs must be on a flat buckle collar or a Martingale unless we are working on an off leash exercise. You may use a 4-6' leash. No flexi leashes. Please bring a mat or small blanket with your dog's scent on it to the first class.",
          'Prerequisite: Family Manners II at KCTC',
        ],
      },
      {
        title: 'Games and More Games',
        description: [
          'This is a fun (and educational) class for dogs who want to use their obedience skills in a fun and challenging way. This class will have a variety of games each night to let you have fun while improving your obedience skills.',
          'Prerequisite: Family Manners Obedience II at KCTC',
        ],
      },
      {
        title: 'Competition Obedience Fundamentals',
        description: [
          "This class will help prepare dog/handler teams for the competition obedience ring by reviewing, refining, and fine-tuning individual exercises. Participation does not require a commitment to competing, provided the team possesses the necessary prerequisite skills. Building upon the skills learned in Basic Obedience, this class will expand your knowledge of competition obedience and introduce you to the requirements for AKC Novice (Companion Dog Title), Beginner Novice, and Preferred Novice Obedience Trials. Instruction will include an overview of applicable AKC Rules and Regulations, trial procedures, and ring etiquette. Dog/handler teams should have a strong working knowledge of advanced obedience skills, including on- and off-leash heeling, off-leash recalls, and stays in all three positions with the handler returning behind the dog. Training will focus on actual trial exercises, including off-leash heeling, Figure 8s, recalls, fronts, finishes, Sit and Stand for Examination, and 60-second group sit- and down-stays. Emphasis will be placed on developing accuracy, consistency, and reliability in preparation for Novice-level competition. Students will also learn proofing exercises to practice at home to strengthen their dog's understanding and reliability of commands. Additional topics will include proper ring entry procedures and completing AKC trial entry forms. This class will help students to prepare for the competition obedience ring by reviewing and fine tuning each exercise. It will also review ring entry and how to fill out entry forms for trials.",
          'Prerequisites: No reactive dogs. Dog/handler teams must possess a strong working knowledge of the basic obedience skills taught in Family Manners II (Family Manners III is preferred). Teams that have not completed Family Manners II at KCTC must obtain instructor approval before enrolling.',
        ],
      },
      {
        title: 'AKC Open Obedience',
        description: [
          'The AKC Open Obedience Class is intended for dogs and handlers who would like to work for their AKC Open/CDX title. In addition to the Novice level skills, this class will introduce students to retrieving, jumping, and out-of-sight stays.',
          'The Open Obedience class is a drop-in class & the cost is $10 per class. Check the homepage for info regarding who to contact about the class.',
          'Prerequisites: Family Manners II and AKC Novice level skills, but a Novice title is not required',
        ],
      },
      {
        title: 'Introduction to AKC Utility Obedience',
        description: [
          'The Introduction to AKC Utility Obedience Class is intended for dogs and handlers who would like to work for their AKC Graduate Open (GO) or Utility (UD) title. In addition to the Open level skills, this class will introduce students to signal exercises, moving stand and exam, scent discrimination, directed retrieving, and directed jumping.',
          'This is a regular 7-week class, not a drop-in class.',
          'Prerequisites: Novice Title and a retrieve',
        ],
      },
      {
        title: 'Rally Obedience Classes (AKC and WCRL)',
        description: [
          'Rally allows the dog and handler to proceed at their own pace through a course of designated stations. Each station has a sign providing instructions regarding the next skill that is to be performed. Scoring is not as rigorous as traditional obedience and a perfect "heel position" is not required. Handlers are permitted to talk and encourage but may not touch the dog or make physical corrections. Rally is for any level of dogs. We have separate AKC and WCRL (formerly APDT) classes.',
          'Prerequisite for AKC Rally: KCTC Family Manners II class (or comparable skills).',
          'Prerequisites for WCRL Rally: For Level 1: Family Manners II class (or equivalent). For Level 2/3: WCRL Rally Level 1 class.',
        ],
      },
      {
        title: 'Competition Level Obedience & Rally Skills',
        description: [
          'This class is geared toward those working to maximize scores in competition Obedience or Rally. Teams will work to refine their skills through challenging exercises. We will evaluate where we are losing points and work toward a solution. This is a class where participants will be asked to contribute ideas, constructively critique each other and offer tips for improvement.',
          'Prerequisite: currently competing at any level in Obedience or Rally',
        ],
      },
    ],
  },
  {
    category: 'Agility',
    notes: [
      'Note - to avoid injury, we do not allow dogs under one year old to do jumps. Dogs between one year and 15 months old may jump at a low height, to be determined by the Instructor. Only dogs over 15 months old may jump at full height.',
      'All Agility classes are 1 dog per handler.',
    ],
    classes: [
      {
        title: 'Level 1 Agility',
        description: [
          'This class introduces dogs and handlers to the many skills needed in this fun sport. Emphasis is on relationship-building with your dog. It includes beginning handling techniques, contact behavior, confidence building on non-competition equipment, and an introduction to the tunnel and table. This class is the first step for handlers with any agility goals, but also good for non-agility folks wanting to build a stronger connection with their dog while having fun!',
          'Prerequisites: Dogs must be non-aggressive and must have successfully completed a Family Manners II Obedience class.',
        ],
      },
      {
        title: 'Level 2 Agility',
        description: [
          'This class builds on the skills learned in Agility 1. It also introduces small contact equipment and tunnels. And it starts training dogs on jumping skills.',
          'Prerequisite: Level 1 Agility',
        ],
      },
      {
        title: 'Level 3.a Agility (Teeters and Weaves)',
        description: [
          'This class is for dogs who wish to learn or improve their teeter and weave pole performance.',
          'Prerequisites: Dogs must be at least one year old and have completed Level 2 Agility, unless otherwise approved by the Instructor.',
        ],
      },
      {
        title: 'Level 3.b Agility (Sequencing with Dog Walk and A-Frame)',
        description: [
          "This class will highlight the Dog Walk, A-Frame, and the Single, Double, Triple, and Broad jumps. It is designed to improve the dog's ability to do these obstacles, as well as learning to complete short sequences. The Teeter and Weave Poles will not be used in this class.",
          'Prerequisites: Dogs must be at least one year old, and must have completed Level 2 Agility.',
        ],
      },
      {
        title: 'Level 4 Agility',
        description: [
          'This class is intended to provide additional sequencing instruction in agility for dogs who are reasonably proficient with all obstacles.',
          'Prerequisites: Dogs must be at least one year old and must have successfully completed a Family Manners Obedience class, and both the Level 3.a and 3.b Agility classes.',
        ],
      },
      {
        title: 'Level 5 Agility',
        description: [
          'This class is intended to provide intermediate level instruction for dogs who have successfully completed the Level 4 Agility class, are familiar with all the obstacles, and can work off leash. It will introduce dogs to multiple-obstacle sequences.',
          'Prerequisites: Dogs must be at least one year old and must have successfully completed the Level 4 Agility class.',
        ],
      },
      {
        title: 'Level 6 Agility',
        description: [
          'This class is for dogs that are proficient on all obstacles, and must be able to run a multi-obstacle sequence. This is a competition-level class.',
          'Prerequisites: Dogs must be at least 15 months old and must have successfully completed the Level 4 Agility class (or equivalent), and must be capable of running a multi-obstacle agility sequence. This class is intended for dogs that are competing (or are eligible to compete) at the AKC Excellent (or higher) level, or their equivalents in other venues.',
          'Prerequisite: Level 5 Agility',
        ],
      },
      {
        title: 'Alphabet Drills (Regular or Beginners)',
        description: [
          'This class concentrates on handling skills using mostly jumps arranged in the shape of the letters of the alphabet. A fun approach to handling!',
          'Prerequisite: Level 4 Agility (for experienced handlers), or Level 2 Agility (for new handlers).',
        ],
      },
      {
        title: 'Agility Games',
        description: [
          'This is a fun class for dogs that are reasonably proficient on most obstacles off-lead. Each week, a different agility game sequence is set up, to simulate the types of games used in agility venues such as CPE, NADAA, or TDAA (Teacup) competitions. In addition to the agility skills used in regular agility classes, this class will address strategy for point accumulation; rules as they apply to specific games, and planning your sequences to maximize your score.',
          'Prerequisites: Dogs must be at least 15 months old and must have successfully completed a Basic Obedience class and Level 4 Agility.',
        ],
      },
      {
        title: 'Flatwork',
        description: [
          'This class will work on skills including front crosses, rear crosses, blind crosses and sending your dog out to work away from you.',
        ],
      },
      {
        title: 'Teacup Agility',
        description: [
          'This class is for little dogs (under 17" high), and will use official Teacup equipment (smaller than regular agility equipment). It is intended for both an active Teacup trialing team or for the team who just wants to have a lighthearted approach to agility for their little pooch.',
          'Prerequisites: Dogs must be at least 15 months old and must have successfully completed Level 3.a Agility (Teeters and Weaves).',
        ],
      },
    ],
  },
  {
    category: 'Miscellaneous',
    classes: [
      {
        title: 'Canine Conditioning',
        description: [
          "This class will show you how to improve your dog's fitness, through a combination of balance, strength, endurance, and stretching. The goals are to help your dog achieve health at any age or stage of life, get body systems working at optimal levels with conditioning, improve body awareness, maintain mobility, decrease risk of injury, build confidence, and improve quality of life. It is for all dogs, not just those who compete in strenuous activities.",
          'Prerequisites: Family Manners Obedience I at KCTC',
        ],
      },
      {
        title: 'Gym Night',
        description: [
          "This class is for dogs who have previously taken the Canine Conditioning class and would like to continue to practice the exercises taught in that class. It is intended to improve your dog's fitness, through a combination of balance, strength, endurance, and stretching.",
          'Prerequisites: Both the dog and handler must have previously taken the Canine Conditioning class at KCTC.',
        ],
      },
      {
        title: 'Conformation and Introduction to Conformation',
        description: [
          'The Conformation Class is designed to prepare both handler and dog for the show ring. Come and learn how to properly show your dog for conformation. It is an ongoing drop-in class. The Introduction class is a 5-week class for dogs and/or handlers who have little or no previous experience with conformation competition. You will learn about the basics of conformation, what classes to enter, individual ring procedures for handling your dog, and the point system for working up to a championship. It is by appointment only. If you are interested in the Introduction to Conformation class, please send an email to info@keystonecanine.com.',
          'Prerequisites: None',
        ],
      },
      {
        title: 'Beginning Scent Work',
        description: [
          "This class focuses on teaching you how to encourage and develop your dog's natural scenting abilities by using their desire to hunt and their love of toys, food and exercise. It's a great class for your dog to have fun, build confidence, and burn lots of mental and physical energy.",
          'Only flat buckle collars and harnesses that are not designed to prevent pulling are permitted in this class.',
          'Bring a long leash (10 feet is recommended).',
          "Bring lots of high value treats. It's recommended that you not feed your dog before class.",
          'All dogs must be crated during class until it is their time to work. Owners can bring their own crate or use one already at KCTC.',
          'Please come prepared to learn by participation, observation and class discussion. Only 1 dog working at a time.',
          'Due to the nature of this training, handlers may need to expect to repeat levels until their team is ready to move on. We do not send teams on if they are not ready.',
          'The class is limited to one dog per handler.',
          'Prerequisites: Dogs must be at least four months old and must have had all their shots.',
        ],
      },
      {
        title: 'Intermediate Scent Work',
        description: [
          "This class advances the dog's scent discrimination skills taught in the basic scent work class. All dogs are taught to identify the same scent, a natural essential oil. Additionally, we introduce techniques and tactics for building better dog/handler teamwork.",
          'Only flat buckle collars and harnesses that are not designed to prevent pulling are permitted in this class.',
          'Bring a long leash (10 feet is recommended).',
          "Bring lots of high value treats. It's recommended that you not feed your dog before class.",
          'All dogs must be crated during class until it is their time to work. Owners can bring their own crate or use one already at KCTC.',
          'Please come prepared to learn by participation, observation and class discussion. Only 1 dog working at a time.',
          'Due to the nature of this training, handlers may need to expect to repeat levels until their team is ready to move on. We do not send teams on if they are not ready.',
          'The class is limited to one dog per handler.',
          'Prerequisites: Beginning Scent Work or instructor approval.',
        ],
      },
      {
        title: 'Advanced Scent Work',
        description: [
          'This class is for dogs that have completed the Intermediate Scent Work class and have met minimum proficiency in finding their initial target odor. This class will continue to develop handler skills and will introduce the teams to additional target odor(s).',
          'Only flat buckle collars and harnesses that are not designed to prevent pulling are permitted in this class.',
          'Bring a long leash (10 feet is recommended).',
          "Bring lots of high value treats. It's recommended that you not feed your dog before class.",
          'All dogs must be crated during class until it is their time to work. Owners can bring their own crate or use one already at KCTC.',
          'Please come prepared to learn by participation, observation and class discussion. Only 1 dog working at a time.',
          'Due to the nature of this training, handlers may need to expect to repeat levels until their team is ready to move on. We do not send teams on if they are not ready.',
          'The class is limited to one dog per handler.',
          'Prerequisites: Intermediate Scent Work class or instructor approval.',
        ],
      },
      {
        title: 'Exterior and Vehicle Nose Work',
        description: [
          'This class is given in the summer months only, in South Park. The instructor will email directions to the grove we will be using for each class. Searches will be outside on uneven ground and in parking lots for vehicle searches. If there should be inclement weather you will be notified 2 hours before class, and the class will meet at the KCTC building. The class is limited to 10 dogs, and is limited to one working dog per person.',
          'Prerequisite: This class is for intermediate to advanced level dogs. No beginners.',
        ],
      },
      {
        title: 'Treibball',
        description: [
          'Does your dog need a job? Do you think he might like to herd, but you don\'t have sheep? Then Treibball is for you and your dog! Dogs must "herd" 8 exercise balls from the center of an area, driving them into a net or "pen" within a designated time period. It is great physical and mental stimulation for any dog, not just herding breeds! Lessons will start with teaching your dog to move away from you to a mat, then learning to push one ball towards you. It is good training problem solving for the owner too!',
          'Prerequisites: Family Manners I. Your dog should be able to work off leash in an area with other dogs and have a good sit, down, stay and come.',
        ],
      },
      {
        title: 'Tricks Class',
        description: [
          'Looking to have fun with your dog? This class will teach you and your dog how to perform a number of tricks from simple to more difficult. Besides being a fun class, this class will also help keep your dog healthier by providing mental stimulation, building physical strength, and boosting the bond between you and your dog. Learning tricks will build confidence and attention. Students may choose to attend the seven week class just for fun or may choose to earn AKC Trick Dog titles during the class. We will introduce easy tricks and progress to more advanced tricks using a variety of props such as hoops, various toys, tap lights, pianos, platforms, etc. Props will be available for each student to use in class or you may choose to bring your own.',
          'Prerequisites: Dog and handler must have successfully completed a Building Puppy Confidence or Family Manners I class at KCTC or comparable class approved by the instructor. Dogs should be comfortable with mild jumping, crawling, stretching, rolling, etc. to be able to complete some tricks at certain levels, and also must be comfortable working in a group setting with other dogs and handlers. They must be able to work off leash at times during the class. No reactive dogs.',
        ],
      },
      {
        title: 'Intro to Flyball',
        description: [
          'This class is designed for the inexperienced dog and/or handler. The class will receive an introduction to flyball box work and jumps, foundation games, motivation and safety, all in a positive learning environment.',
          'Prerequisites: Family Manners I; at least 12 months old. Bring soft treats and a harness for your dog.',
        ],
      },
      {
        title: 'Rodeo Dog',
        description: [
          'The purpose of Rodeo Dog is to form a bond with your dog and compete in a fun and safe environment. The dog moves around or between barrels, and the owner finds it challenging to decide the best way to work the dog. The team may start at an easy level which is on leash, and works their way to harder and more challenging levels. This requires more training and more bonding within the team. Rodeo Dog results in well-rounded and conditioned dogs. It demonstrates training and good teamwork. Rodeo Dog does not discriminate against any dog or handler because of a disability. Accommodations can be made. Good teamwork can develop with any dog and handler team. Rodeo Dog improves handling skills that can be incorporated for use in agility (or other disciplines and venues).',
          'Prerequisite: Family Manners I',
        ],
      },
      {
        title: 'Rookie Sampler Of Fun Class',
        description: [
          'New to dog training and looking to have fun with your pup? Recently completed a puppy class and not sure what to try next in your training? This class is designed for new less experienced handlers who want to have fun with their dogs and sample a variety of dog sports and games while building the bond with each other. Each week a different dog sport will be introduced such as Rally, Speedway, Tricks, Sniff Work, Rodeo Dog and various games so that you can try some of the many classes offered at KCTC. Fun, fun, fun!!!',
          'Prerequisites: Completion of Puppy Preschool, Building Puppy Confidence and/or Family Manners I. No reactive dogs.',
        ],
      },
    ],
  },
];

export default function ClassDescriptions() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <h1>📖 Classes at Keystone Canine Training Club</h1>
        <p>Descriptions of the training classes we offer</p>
      </section>

      <section className={styles.contentStacked}>
        <details className={`${styles.card} ${styles.collapsible}`} open>
          <summary className={styles.collapsibleSummary}>General Information</summary>
          <p>
            Keystone Canine Training Club offers a wide variety of training classes, as listed
            below. Not every class is offered every session. Please check Keystone's{' '}
            <Link to="/classes" className={styles.inlineLink}>
              Class Schedule
            </Link>{' '}
            page for the latest information on classes currently offered, and their start dates and
            times. Classes are seven weeks unless otherwise stated on the Schedule of Classes.
            Classes are 50 minutes. See the{' '}
            <Link to="/class-prices" className={styles.inlineLink}>
              Class Prices
            </Link>{' '}
            page for the cost for each class. Most seven-week classes are $100 for non-members and
            $30 for members.
          </p>
          <p>
            Click on the link at the end of this preamble for the suggested sequence of classes to
            take.
          </p>
          <p>
            For all classes except "Drop-in" classes, registration and payment are required by the
            closing date on the homepage for each session of classes. We recommend that you bring
            your own water bowl for your dog. If you bring more than one dog to an obedience class,
            each dog must have a separate handler.
          </p>
          <p>
            What is taught in each class will be tailored to the skill level of the majority of
            dogs in the class. Enrollment in all classes is subject to the approval of the
            Instructor.
          </p>
        </details>

        <details className={`${styles.card} ${styles.collapsible}`}>
          <summary className={styles.collapsibleSummary}>Vaccination Requirements</summary>
          <p>
            All dogs must be up to date on their vaccinations. You must bring a copy of your dog's
            vaccination records to your first class, if you are not a KCTC member (unless KCTC
            already has a copy from a previous class you have taken).
          </p>
          <p>
            We require the following vaccinations, in accordance with the guidelines of the
            American Animal Hospital Association: Dogs must be vaccinated against rabies (when old
            enough, normally at 16 weeks), and must be vaccinated with DHPP (distemper, hepatitis,
            [adenovirus-2], parainfluenza, and parvovirus), at intervals determined by your
            veterinarian. Except for rabies, titer test results are acceptable as an alternative.
            Older dogs (typically over 10 years old) are not required to continue with booster
            shots, if approved by your veterinarian.
          </p>
          <p>
            Our instructors reserve the right to ask you to withdraw from a class if there is a
            problem with your dog's behavior, or if the class is a poor fit for your dog.
          </p>
        </details>

        <details className={`${styles.card} ${styles.collapsible}`}>
          <summary className={styles.collapsibleSummary}>Leash & Collar Policy</summary>
          <p>
            All dogs must be on leash or crated when not working. For most classes, a six-foot lead
            is the preferable length. Also, for most classes, flat buckle, martingale, slip or
            chain collars, and harnesses may be used.
          </p>
          <p>When dogs are actively working during class, the following restrictions apply:</p>
          <ul>
            <li>
              Choke collars (slip or chain) and flexible leashes such as "Flexi-leads" cannot be
              used.
            </li>
            <li>
              We do not allow the use of prong collars in class, because they can injure a dog not
              fitted correctly, if not put on a dog correctly, or not used correctly.
            </li>
            <li>For Agility classes, only flat buckle collars may be used (for safety).</li>
          </ul>
          <p>
            Additional restrictions may apply to specific classes, based on dog safety or
            competition rules for that venue. If appropriate, your instructor may suggest a collar
            different from the one you have in order to help you with handling/teaching your dog.
          </p>
        </details>

        <details className={`${styles.card} ${styles.collapsible}`}>
          <summary className={styles.collapsibleSummary}>Enrollment & Questions</summary>
          <p>
            If you have any questions about which is the right class for you and your dog, please
            call us at <a href="tel:412-833-2211" className={styles.inlineLink}>412-833-2211</a>.
          </p>
          <p>
            We only accept on-line enrollments. Go to the{' '}
            <Link to="/classes" className={styles.inlineLink}>
              Class Schedule
            </Link>{' '}
            page to enroll. Please read the enrollment instructions on that page before enrolling.
          </p>
          <ul>
            <li>
              <a
                href="http://www.keystonecanine.com/Classes/Support%20Files%20for%20Classes/20181209_InformationOnPreparingForYourFirstClass.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.inlineLink}
              >
                Information on Preparing for Your First Class (PDF)
              </a>
            </li>
            <li>
              <a
                href="http://www.keystonecanine.com/Classes/Support%20Files%20for%20Classes/CLASS%20REQUIREMENTS.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.inlineLink}
              >
                KCTC Suggested Sequence of Classes (PDF)
              </a>
            </li>
          </ul>
        </details>

        {classCategories.map((category) => (
          <div key={category.category} className={styles.categoryGroup}>
            <h2 className={styles.categoryHeading}>{category.category}</h2>
            {category.notes?.map((note, index) => (
              <p key={index} className={styles.categoryNote}>
                {note}
              </p>
            ))}
            {category.classes.map((classInfo) => (
              <details key={classInfo.title} className={`${styles.card} ${styles.collapsible}`}>
                <summary className={styles.collapsibleSummary}>{classInfo.title}</summary>
                {classInfo.description.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </details>
            ))}
          </div>
        ))}
      </section>

      <div className={styles.backLink}>
        <Link to="/">← Back to Home</Link>
      </div>
    </div>
  );
}
