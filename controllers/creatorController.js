exports.signup = (req, res) => {
    res.send("Creator signup");
};

exports.login = (req, res) => {
    res.send("Creator login");
};

exports.createProject = (req, res) => {
    res.send("Creator can create project");
};

exports.submitProject = (req, res) => {
    res.send("Creator submitted project idea");
};

exports.uploadStory = (req, res) => {
    res.send("Creator uploaded project story");
};

exports.viewCollaborators = (req, res) => {
    res.send("Creator can view collaborators");
};

exports.deleteProject = (req, res) => {
    res.send("Creator deleted project");
};
