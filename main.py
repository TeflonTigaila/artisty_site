from flask import Flask , render_template 

site = Flask(__name__)

@site.route("/")
def a():
    return render_template( "index.html" )

@site.route("/manichiura")
def b():
    return render_template( "machiura.html" )
@site.route("/recenzii")
def c():
    return render_template( "recenzii.html" )



if __name__ =="__main__":
    site.run(host="172.16.100.253", port=8000, debug=True)
