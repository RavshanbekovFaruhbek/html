# #fayl =open("data.txt","r")#(read)-oqish.
# #print(fayl.read())
# fayl.close()

# fayl=open("data.txt","a")#(append)-qo'shish.
# text=input("Yangi matn kiriting: ")
# fayl.write(text +"\n")
# fayl.close()

# fayl=open("text.txt","w") #(write)-yozish.Agar fayl mavjud bolsa,uning ichidagi ma'lumot
# text=input("Yangi matn write kiriting: ")
# fayl.write(text +"\n")
# fayl.close()





while True:
    text =input("Mening orzularim:")
    if text.lower()=="exit":
        print("Dasturdan Tugadi.")
        break
    fayl =open("Orzular.txt","a")
    fayl.close()
