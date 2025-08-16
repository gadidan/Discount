CREATE TABLE [dbo].[TBL_Discount_test](
	[Id] [int] not NULL,
	[Name] [nvarchar](100) not NULL,
	[Grade] [smallint] NULL,
	[Email] [nvarchar](100) NULL,
	[DateJoined] [datetime2](7) NULL,
	[Address] [nvarchar](100) NULL,
	[City] [nvarchar](100) NULL,
	[Country] [nvarchar](100) NULL,
	[ZIP] [int] NULL,
	[Subject]  [nvarchar](100) NULL
) ON [PRIMARY]
GO



----delete from TBL_Discount_test
INSERT INTO [dbo].[TBL_Discount_test] (
    Id, Name, Grade, Email, DateJoined, Address, City, Country, ZIP, Subject
)
SELECT
    RN  + 30000000 AS Id,
    CONCAT('Name', RN) AS Name,
    (5 + CAST(CRYPT_GEN_RANDOM(1) AS INT) % 5) * 10 + CAST(CRYPT_GEN_RANDOM(1) AS INT) % 10  AS Grade,
    CONCAT('user', RN, '@example.com')  AS Email,
    cast(DATEADD(DAY, -RN, GETDATE()) as date) AS DateJoined,
    CONCAT('Address ', RN, ' Main St') AS Address,
    CASE WHEN RN % 5 = 1 THEN 'Tel Aviv'
         WHEN RN % 5 = 2 THEN 'Jerusalem'
         WHEN RN % 5 = 3 THEN 'Haifa'
         WHEN RN % 5 = 4 THEN 'Beer Sheva'
         ELSE 'Eilat'
    END AS City,
    'Israel' AS Country,
    5000000 + (CAST(CRYPT_GEN_RANDOM(1) AS INT) % 10) * 100000 + (CAST(CRYPT_GEN_RANDOM(1) AS INT) %10) * 1000 + (CAST(CRYPT_GEN_RANDOM(1) AS INT) % 10 )* 10  AS ZIP,
    CASE WHEN RN % 4 = 1 THEN 'Math'
         WHEN RN % 4 = 2 THEN 'Science'
         WHEN RN % 4 = 3 THEN 'History'
         ELSE 'English'
    END AS Subject
FROM (
    SELECT ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) AS RN
    FROM sys.all_objects
) T
WHERE RN <= 100;


--select * from [dbo].[TBL_Discount_test];

--GO;
--exec spGetStudentData -1

Create proc [dbo].[spGetStudentData]
	
	@Id int = -1
		
	as
	Begin 	
		begin try

			if @Id = -1
			begin
				set @Id = null
			end;

			--declare @Id int = null
			select [Id], [Name], [Grade], [Email], [DateJoined], [Address], [City], [Country], [ZIP], [Subject]
				FROM [dbo].[TBL_Discount_test] 
			
  				where Id = ISNULL(@Id, Id)
					
			return 0
 		end try
	
		begin catch       
			--write to log table
			return -1
		end catch
	End