exports.browseProjects = (req, res) => {
    res.send("Visitor can browse projects");
};

exports.searchProjects = (req, res) => {
    res.send("Visitor can search projects");
};

exports.startProject = (req, res) => {
    res.send("Visitor can start a project");
};

exports.signup = (req, res) => {
    res.send("Visitor signup");
};

exports.login = (req, res) => {
    res.send("Visitor login");
};

exports.selectCategory = (req, res) => {
    res.send("Visitor can select a project category");
};

exports.selectSubCategory = (req, res) => {
    res.send("Visitor can select a project sub-category");
};
