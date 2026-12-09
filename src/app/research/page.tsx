import styles from "./research.module.css";

export default function Research() {
    return (
        <main className={styles.main}>
            <div className={styles.content}>
                <div className={styles.interest}>
                    <p className={styles.interestTitle}>Area(s) of Interest</p>
                    <hr></hr>
                    <p>My interests lie broadly in <b>algorithmic fairness</b> &mdash; particularly in domains that use algorithmic decision-making &mdash; as well as <b>AI governance</b> and <b>tech policy</b>. I would like to to use theoretical models and causal inference to investigate the use of machine learning algorithms in social systems that have been historically discriminatory and biased.</p>
                    
                </div>
                <div className={styles.papers}>
                    <div className={styles.ongoing}>
                        <h2 className={styles.ongoingTitle}>Ongoing Paper(s)</h2>
                        <div className={styles.projectDescription}>
                            <p><b>Project Description</b>: Machine learning (ML) models are being increasingly used in a wide range of application
                            domains (e.g., loan applications, healthcare, hiring, criminal justice, etc.). There is mounting
                            concern that the complexity and opacity of ML models perpetuates systemic biases and discrimination reflected in
                            training data. The naive way to determine whether a model is biased is to compare its predictions on
                            subpopulations of the test data. Imagine implementing this process on an expensive multi-layer feed-forward
                            neural network -- only to find that the model is biased and should not be used for the task. It is of interest to
                            determine whether an ML model is fair even before deploying it in practical real-time applications.</p>
                        </div>
                        <div className={styles.rq}>
                        <p><b>RQ</b>: Can we measure the goodness of data for fairness of downstream ML tasks?</p>
                        </div>
                    </div>

                    <div className={styles.review}> 
                        <h2 className={styles.reviewTitle}>Under Review</h2>
                        <h3> The &#39;Who,&#39; &#39;How,&#39; and &#39;When,&#39; of Elite Political Discourse on Twitter/X Before and After the Murder of George Floyd.</h3>
                        <div className={styles.coauthors}> Alyssa Smith, <u>Ahana Bhattacharya</u>, Holliday Sims, and Kenneth Joseph</div>
                        {/* <div className={styles.conference}></div> */}
                        <div className={styles.abstract}>
                            <p><b><a href="https://link.springer.com/article/10.1140/epjds/s13688-026-00727-1">Paper</a></b></p>
                        </div>

                        <h3> Justice in Child Welfare Policy: Towards the Development of a Contextual Ethics Framework for Deployment of AI in Human Service Systems.</h3>
                        <div className={styles.coauthors}>Maria Rodriguez, Seventy Hall, Kenneth Joseph, <u>Ahana Bhattacharya</u>, Benson Cai, Hannah Wilcox, and Connor Wurst</div>
                        {/* <div className={styles.conference}></div> */}
                        <div className={styles.abstract}>
                            <p><b>Abstract</b>: Scholars investigating AI in high stakes settings have proposed ML solutions ranging from reformist to progressive, attempting to adjudicate between justice as equity and 
                            justice as fairness. Progressive work asks the system to reorder its prioritization of the values that define justice (equity), while reformist work builds tools that work within the existing 
                            justice value structure (fairness). The present work asks: what are the justice values (implied or enacted) by state-level child welfare administrative policy in the United States? We conduct 
                            a mixed-methods analysis of child welfare policy in the United States and find a range of implied justice values within administrative rules, from established concepts like fairness and equity 
                            to more nuanced foci on bodies as property. Our work contributes to a deeper understanding of the interplay between AI and policy, highlighting the importance of enacted values in shaping how we 
                            design AI tools in high stakes decision settings.</p>
                        </div>
                    </div>
                </div>
                <div className={styles.cvCite}>
                    <p>my CV template can be found <u><a href="https://github.com/SebastinSanty/Just-Another-Research-CV">here</a></u>.</p>
                </div>
            </div>
        </main>
    );
  }
