public class Msin{
    public static int binary(int[]nums,int target){
        int i=0;
        int j=nums.length-1;
        while(i<=j){
            int mid = i+(j-i)/2;
            if(nums[mid]>target){
                j = mid -1;

            }
            else if(nums[mid]<target){
                i = mid+1;
            }
            else{
                return mid;
            }
        }
        return -1;
    }




    public static void main(String[] args){
        int [] nums ={1,2,3,4,5};
        System.out.println(binary(nums,2));

    }
}